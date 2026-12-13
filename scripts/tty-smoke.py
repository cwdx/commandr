"""POSIX smoke test. A real tty and a fixture executable, no agent required."""
import fcntl, os, pathlib, pty, re, select, struct, sys, tempfile, termios, time, signal

command = sys.argv[1:] or ['node','src/main.ts']
with tempfile.TemporaryDirectory() as folder:
    base = pathlib.Path(folder)
    import subprocess
    subprocess.run(['git','init','-q','-b','smoke',folder],check=True)
    (base/'file').write_text('tracked edit')
    subprocess.run(['git','-C',folder,'add','file'],check=True)
    command += ['--repo',folder]
    pid, fd = pty.fork()
    if not pid:
        os.environ.update(TERM='xterm-256color', COMMANDR_FIXTURE=folder, XDG_STATE_HOME=folder,
                          COMMANDR_HC=os.path.abspath('test/hc-fixture.mjs'))
        fcntl.ioctl(0, termios.TIOCSWINSZ, struct.pack('HHHH',30,112,0,0))
        os.execvp(command[0],command)
    def expect(word):
        end = time.monotonic()+5
        text = b''
        while time.monotonic() < end:
            if select.select([fd],[],[],0.1)[0]:
                try: text += os.read(fd,16384)
                except OSError: break
                if word.encode() in text: return
        raise AssertionError((word,re.sub(rb'\x1b\[[^a-zA-Z]*[a-zA-Z]',b'',text)[-600:]))
    def press(key):
        time.sleep(0.08)
        os.write(fd,key)
    try:
        expect('core')
        time.sleep(.35)
        press(b'd')
        expect('tracked edit')
        press(b'\x1b')
        press(b'\r')
        expect('Preview text here')
        (base/'changed').touch()
        press(b'\r')
        expect('Target changed')
        assert 'attach' not in (base/'calls').read_text()
        (base/'changed').unlink()
        for key in [b'o', b'\r']:
            press(b'p')
            expect('Preview text here')
            press(key)
            expect('Fixture received TTY')
            expect('core')
        time.sleep(.3)
        press(b' ')
        expect('Marked seen')
        press(b'q')
        calls = (base/'calls').read_text().splitlines()
        assert [c for c in calls if c.startswith('attach')] == ['attach --observe t7','attach t7'],calls
        for _ in range(80):
            child, status = os.waitpid(pid, os.WNOHANG)
            if child:
                pid = 0
                assert status == 0, status
                break
            time.sleep(.04)
        assert pid == 0, 'Did not exit'
        marks = next((base/'commandr').glob('*.json')).read_text()
        assert all(s not in marks for s in ['Preview','Review changelog','Can I proceed','t7',folder])
        print('PASS: preview, stale refusal, observe, attach, two returns, hashed state and clean quit')
    finally:
        if pid:
            try: os.killpg(pid,signal.SIGKILL)
            except ProcessLookupError: pass
        os.close(fd)
