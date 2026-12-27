; Instalador de Mocha Dinos para Windows. Se instala solo para la persona que lo abre, sin pedir permisos de administrador.
; Con -DSOLOJUEGO arma el actualizador: cambia solo el juego de un programa ya instalado, y pesa menos de 1 MB.
; Instalarlo encima actualiza el juego. La partida vive en %APPDATA%\MochaDinos y nunca se toca.
Unicode true
!include MUI2.nsh
!include FileFunc.nsh
Name "Mocha Dinos"
OutFile "${SALIDA}"
InstallDir "$LOCALAPPDATA\Programs\MochaDinos"
RequestExecutionLevel user
SetCompressor /SOLID lzma
SetCompressorDictSize 64
!define REG "Software\Microsoft\Windows\CurrentVersion\Uninstall\MochaDinos"
!define MUI_ICON "${ICONO}"
!define MUI_UNICON "${ICONO}"
!define MUI_FINISHPAGE_RUN "$INSTDIR\MochaDinos.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Jugar ahora"
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Spanish"
VIProductVersion "${VERSION}.0.0"
VIAddVersionKey "ProductName" "Mocha Dinos"
VIAddVersionKey "FileDescription" "Instalador de Mocha Dinos"
VIAddVersionKey "FileVersion" "${VERSION}"
VIAddVersionKey "LegalCopyright" "Mocha Dinos"

; espera hasta 20 segundos a que el juego se cierre
!macro ESPERA
  StrCpy $R0 0
  ${DoWhile} ${FileExists} "$INSTDIR\MochaDinos.exe"
    ClearErrors
    FileOpen $R1 "$INSTDIR\MochaDinos.exe" a
    ${IfNot} ${Errors}
      FileClose $R1
      ${ExitDo}
    ${EndIf}
    IntOp $R0 $R0 + 1
    ${If} $R0 > 40
      MessageBox MB_OK|MB_ICONEXCLAMATION "Cierra Mocha Dinos y vuelve a intentarlo." /SD IDOK
      Abort
    ${EndIf}
    Sleep 500
  ${Loop}
!macroend

Section
  SetShellVarContext current
!ifdef SOLOJUEGO
  ${IfNot} ${FileExists} "$INSTDIR\MochaDinos.exe"
    MessageBox MB_OK|MB_ICONEXCLAMATION "Primero instala Mocha Dinos con MochaDinos-Instalar.exe. Este archivo solo actualiza el juego." /SD IDOK
    Abort
  ${EndIf}
!endif
  !insertmacro ESPERA
  RMDir /r "$INSTDIR\resources\app"
!ifdef SOLOJUEGO
  SetOutPath "$INSTDIR\resources\app"
  File /r "${CARPETA}/resources/app/*"
  SetOutPath "$INSTDIR"
!else
  RMDir /r "$INSTDIR\locales"
  SetOutPath "$INSTDIR"
  File /r "${CARPETA}/*"
!endif
  WriteUninstaller "$INSTDIR\Desinstalar.exe"
  CreateShortCut "$DESKTOP\Mocha Dinos.lnk" "$INSTDIR\MochaDinos.exe"
  CreateShortCut "$SMPROGRAMS\Mocha Dinos.lnk" "$INSTDIR\MochaDinos.exe"
  WriteRegStr HKCU "${REG}" "DisplayName" "Mocha Dinos"
  WriteRegStr HKCU "${REG}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${REG}" "DisplayIcon" "$INSTDIR\MochaDinos.exe"
  WriteRegStr HKCU "${REG}" "UninstallString" '"$INSTDIR\Desinstalar.exe"'
  WriteRegDWORD HKCU "${REG}" "NoModify" 1
  WriteRegDWORD HKCU "${REG}" "NoRepair" 1
  ${GetParameters} $R2
  ClearErrors
  ${GetOptions} $R2 "/abrir" $R3
  ${IfNot} ${Errors}
    Exec '"$INSTDIR\MochaDinos.exe"'
  ${EndIf}
SectionEnd

Section Uninstall
  SetShellVarContext current
  ${IfNot} ${FileExists} "$INSTDIR\MochaDinos.exe"
    Abort
  ${EndIf}
  !insertmacro ESPERA
  RMDir /r "$INSTDIR"
  Delete "$DESKTOP\Mocha Dinos.lnk"
  Delete "$SMPROGRAMS\Mocha Dinos.lnk"
  DeleteRegKey HKCU "${REG}"
SectionEnd
