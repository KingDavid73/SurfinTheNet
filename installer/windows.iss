#define MyAppName "Surfin' the Net"
#ifndef MyAppVersion
#error Use scripts/build-windows-installer.ps1 to supply the release version
#endif
#define MyAppPublisher "David"
#define MyAppExeName "Surfin' the Net.exe"
#define MyPackageDir "..\out\Surfin' the Net-win32-x64"

[Setup]
AppId={{7DC01B6A-EB8F-4A78-8F88-13DD9F31FE67}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppPublisher={#MyAppPublisher}
DefaultDirName={autopf}\SurfinTheNet
DefaultGroupName={#MyAppName}
DisableProgramGroupPage=yes
VersionInfoVersion={#MyAppVersion}
OutputDir=..\out\make\inno\{#MyAppVersion}
Compression=zip/1
#ifdef Patch
OutputBaseFilename=SurfinTheNet-{#MyAppVersion}-Patch
Uninstallable=no
DisableDirPage=no
DirExistsWarning=no
DisableWelcomePage=no
#else
OutputBaseFilename=SurfinTheNet-{#MyAppVersion}-Setup
AllowNoIcons=yes
DiskSpanning=yes
DiskSliceSize=1900000000
SlicesPerDisk=1
#endif
WizardStyle=modern
PrivilegesRequired=admin
PrivilegesRequiredOverridesAllowed=commandline
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
CloseApplications=yes
RestartApplications=no
UninstallDisplayIcon={app}\{#MyAppExeName}

[Languages]
Name: "english"; MessagesFile: "compiler:Default.isl"

#ifdef Patch
[Messages]
WelcomeLabel1=Update Surfin' the Net
WelcomeLabel2=Close the game before continuing.%n%nThis patch updates the game and character files. Your saved games, chats and local AI model stay in place.
SelectDirLabel3=Select the existing folder containing Surfin' the Net.exe.
FinishedHeadingLabel=Update complete
FinishedLabel=Surfin' the Net has been updated. Use your usual shortcut to play.

[Files]
Source: "{#MyPackageDir}\{#MyAppExeName}"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#MyPackageDir}\resources\app.asar"; DestDir: "{app}\resources"; Flags: ignoreversion
Source: "{#MyPackageDir}\resources\personas\*"; DestDir: "{app}\resources\personas"; Flags: ignoreversion recursesubdirs

[Code]
function PrepareToInstall(var NeedsRestart: Boolean): String;
var
  Root, Version: String;
begin
  Root := AddBackslash(WizardDirValue);
  Result := 'Please select an existing Surfin'' the Net installation. For a fresh installation use Setup instead.';
  if not GetVersionNumbersString(Root + 'Surfin'' the Net.exe', Version) then exit;
  if not FileExists(Root + 'resources\app.asar') then exit;
  if not FileExists(Root + 'resources\app.asar.unpacked\node_modules\@node-llama-cpp\win-x64\bins\win-x64\llama-addon.node') then exit;
  if (Version <> '0.1.0.0') and (Version <> '{#MyAppVersion}.0') then begin
    Result := 'This patch is for version 0.1.0 or {#MyAppVersion}. Selected version: ' + Version;
    exit;
  end;
  Result := '';
end;
#else
[Tasks]
Name: "desktopicon"; Description: "Create a desktop shortcut"; GroupDescription: "Additional shortcuts:"; Flags: unchecked

[Files]
Source: "{#MyPackageDir}\*"; Excludes: "\resources\models\*.gguf"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs
Source: "{#MyPackageDir}\resources\models\*.gguf"; DestDir: "{app}\resources\models"; Flags: ignoreversion nocompression

[Icons]
Name: "{group}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"
Name: "{autodesktop}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"; Tasks: desktopicon

[Run]
Filename: "{app}\{#MyAppExeName}"; Description: "Launch {#MyAppName}"; Flags: nowait postinstall skipifsilent
#endif
