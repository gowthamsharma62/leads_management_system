# Frontend Quick Start

## Installation

### If you get PowerShell execution policy error:

**Use npm.cmd directly:**
```powershell
& "C:\Program Files\nodejs\npm.cmd" install
```

**Or use Command Prompt (cmd) instead:**
```cmd
cd C:\Users\hp\Desktop\leads\frontend
npm install
```

**Or run the helper script:**
```powershell
.\npm-install.ps1
```

## Start Development Server

```powershell
# Using npm.cmd
& "C:\Program Files\nodejs\npm.cmd" run dev

# Or if npm works normally
npm run dev
```

## Alternative: Create npm aliases

Add these to your PowerShell profile to make it easier:

```powershell
# Edit your profile
notepad $PROFILE

# Add these lines:
function npm { & "C:\Program Files\nodejs\npm.cmd" $args }
function npx { & "C:\Program Files\nodejs\npx.cmd" $args }
```

Then you can use `npm install` and `npm run dev` normally!

