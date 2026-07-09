# Git Hands-On Commands

## HOL 1: Setup, Init, Add, Commit, Push

```bash
git --version
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global core.editor "notepad++ -multiInst -nosession"
mkdir GitDemo && cd GitDemo
git init
echo "Welcome to Git hands-on" > welcome.txt
git status
git add welcome.txt
git commit -m "Add welcome file"
git remote add origin <remote-url>
git pull origin master --allow-unrelated-histories
git push -u origin master
```

## HOL 2: .gitignore

```bash
touch debug.log
mkdir log && touch log/app.log
printf "*.log\nlog/\n*.orig\n" > .gitignore
git status
git add .gitignore
git commit -m "Ignore logs and merge backups"
```

## HOL 3: Branch and Merge

```bash
git checkout -b GitNewBranch
echo "Branch content" > branch-file.txt
git add branch-file.txt && git commit -m "Add branch content"
git checkout master
git diff master GitNewBranch
git merge GitNewBranch
git log --oneline --graph --decorate
git branch -d GitNewBranch
```

## HOL 4: Conflict Resolution

```bash
git checkout -b GitWork
echo "<message>from branch</message>" > hello.xml
git add hello.xml && git commit -m "Add hello from branch"
git checkout master
echo "<message>from master</message>" > hello.xml
git add hello.xml && git commit -m "Add hello from master"
git merge GitWork
# edit hello.xml, remove conflict markers, keep final content
git add hello.xml && git commit -m "Resolve hello.xml conflict"
printf "*.orig\n" >> .gitignore
git add .gitignore && git commit -m "Ignore merge backup files"
git branch -d GitWork
```

## HOL 5: Cleanup and Push

```bash
git status
git branch -a
git pull origin master
git push origin master
```
