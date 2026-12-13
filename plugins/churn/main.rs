// Rank tracked edits, counting both passes when a file has staged and unstaged work.
use std::collections::BTreeMap;
use std::io::{self, Read};

#[derive(Default)]
struct File {
    plus: usize,
    minus: usize,
    kind: &'static str,
}

impl File {
    fn total(&self) -> usize { self.plus + self.minus }
}

// Git leaves spaces unquoted. In a no-renames diff, both paths have the same
// length, even for a path containing " b/". Keep Git's escapes intact.
fn path(pair: &str) -> &str {
    let mid = pair.len() / 2;
    let dest = if pair.as_bytes().get(mid) == Some(&b' ') && pair.get(2..mid) == pair.get(mid+3..) {
        &pair[mid+1..]
    } else {
        pair.split_once(" b/").map_or(pair, |(_, name)| name)
    };
    let dest = dest.trim_matches('"');
    dest.strip_prefix("b/").unwrap_or(dest)
}

fn report(patch: &str, cols: usize) -> String {
    let mut files = BTreeMap::<&str, File>::new();
    let mut lines = patch.lines().peekable();
    while let Some(header) = lines.next() {
        if let Some(name) = header.strip_prefix("diff --cc ").or_else(|| header.strip_prefix("diff --combined ")) {
            files.entry(name).or_default().kind = "conflict";
            continue;
        }
        let Some(pair) = header.strip_prefix("diff --git ") else { continue };
        let mut name = path(pair);
        let mut hunk = false;
        let mut change = File::default();
        while let Some(line) = lines.next_if(|s| !s.starts_with("diff ")) {
            if line.starts_with("@@ ") { hunk = true }
            else if hunk {
                change.plus += usize::from(line.starts_with('+'));
                change.minus += usize::from(line.starts_with('-'));
            } else if line.starts_with("Binary files ") || line == "GIT binary patch" {
                change.kind = "binary";
            } else if let Some(to) = line.strip_prefix("rename to ") {
                name = to.trim_matches('"');
                change.kind = "renamed";
            }
        }
        let file = files.entry(name).or_default();
        file.plus += change.plus;
        file.minus += change.minus;
        if !change.kind.is_empty() { file.kind = change.kind }
    }
    let mut rows: Vec<_> = files.into_iter().collect();
    if rows.is_empty() { return "No tracked changes to rank.".into() }
    rows.sort_by_key(|(_, f)| std::cmp::Reverse(f.total()));
    let peak = rows[0].1.total().max(1);
    let plus: usize = rows.iter().map(|(_, f)| f.plus).sum();
    let minus: usize = rows.iter().map(|(_, f)| f.minus).sum();
    let n = rows.len();
    let plural = if n == 1 { "" } else { "s" };
    let mut out = format!("{n} file{plural}   +{plus} -{minus}\n");
    let scale = (cols / 7).clamp(3, 14);
    let width = 8.max(format!("+{plus} -{minus}").len());
    let room = cols.saturating_sub(scale + width + 4).max(4);
    for (name, file) in rows.iter().take(12) {
        let count = match (file.total(), file.kind) {
            (0, "") => "metadata".into(),
            (0, kind) => kind.into(),
            _ => format!("+{} -{}", file.plus, file.minus),
        };
        let bar = "█".repeat((file.total() * scale).div_ceil(peak));
        let mut label: String = name.chars().map(|c| if c.is_ascii_control() || !c.is_ascii() { '?' } else { c }).collect();
        if label.len() > room { label = format!("…{}", &label[label.len()-room+1..]) }
        out.push_str(&format!("\n{bar:<scale$}  {count:>width$}  {label}"));
    }
    if n > 12 { out.push_str(&format!("\n{} more files", n - 12)) }
    out
}

fn main() -> io::Result<()> {
    const MAX: u64 = 2 * 1024 * 1024 + 64;
    let mut patch = String::new();
    io::stdin().take(MAX + 1).read_to_string(&mut patch)?;
    if patch.len() as u64 > MAX { return Err(io::Error::other("Patch too large")) }
    let cols = std::env::var("COMMANDR_COLS").ok().and_then(|s| s.parse().ok()).unwrap_or(60usize);
    println!("{}", report(&patch, cols.clamp(26, 160)));
    Ok(())
}

#[test]
fn rank_both_passes_and_never_echo_hunks() {
    let patch = "Staged\ndiff --git a/z b/z\n--- a/z\n+++ b/z\n@@ -1 +1 @@\n-secret\n+private\n\
                 diff --git a/a b/a\n@@ -0,0 +1 @@\n+other\n\
                 Unstaged\ndiff --git a/z b/z\n@@ -1 +1 @@\n---minus\n+++plus\n";
    let out = report(patch, 35);
    assert!(out.starts_with("2 files   +3 -2"));
    assert!(out.lines().nth(2).unwrap().ends_with("+2 -2  z"));
    for s in ["secret", "private", "other", "minus", "plus"] { assert!(!out.contains(s)) }
}

#[test]
fn names_and_metadata() {
    assert_eq!(path("a/my b/a file b/my b/a file"), "my b/a file");
    assert_eq!(path(r#""a/tab\tname" "b/tab\tname""#), r#"tab\tname"#);
    let out = report("diff --git a/bin b/bin\nBinary files a/bin and b/bin differ\n\
                      diff --git a/old b/new name\nrename to new name\ndiff --cc merge.txt\n", 60);
    assert!(out.contains("binary  bin"));
    assert!(out.contains("renamed  new name"));
    assert!(out.contains("conflict  merge.txt"));
    assert_eq!(report("", 35), "No tracked changes to rank.");
}

#[test]
fn compact_safe_output() {
    let mut patch = String::new();
    for i in 0..15 {
        let path = format!("very long path {i}/\x1b[0m.rs");
        patch.push_str(&format!("diff --git a/{path} b/{path}\n@@ -0,0 +1 @@\n+secret\n"));
    }
    let out = report(&patch, 35);
    assert!(out.lines().all(|s| s.chars().count() <= 35 && !s.chars().any(char::is_control)));
    assert!(out.ends_with("3 more files"));
}
