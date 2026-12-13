"""Warm-cache startup to a distinctive label visible in the first PTY frame, not ready-to-attach time."""
import fcntl, os, pty, select, statistics, struct, sys, termios, time
from pathlib import Path

def sample(cmd):
    start = time.perf_counter_ns()
    pid,fd = pty.fork()
    if not pid:
        os.environ['TERM']='xterm-256color'
        fcntl.ioctl(0,termios.TIOCSWINSZ,struct.pack('HHHH',30,112,0,0))
        os.execvp(cmd[0],cmd+['--demo'])
    text = b''
    while b'Rotate refresh tokens' not in text:
        if not select.select([fd],[],[],4)[0]: raise TimeoutError()
        text += os.read(fd,65536)
    ms = (time.perf_counter_ns()-start)/1e6
    os.write(fd,b'q')
    assert os.waitpid(pid,0)[1] == 0
    os.close(fd)
    return ms

cmds = [['node','src/main.ts'],['node','commandr.mjs'],['./commandr-native']]
for cmd in cmds: sample(cmd)
runs = [[sample(c) for c in cmds] for _ in range(21)]
for cmd, times in zip(cmds,zip(*runs)):
    print(' '.join(cmd),'bytes',Path(cmd[-1]).stat().st_size,'median ms',round(statistics.median(times),2),
           'p95 ms',round(sorted(times)[19],2))
