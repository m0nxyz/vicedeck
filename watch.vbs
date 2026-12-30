' Started with Windows. Keeps the achievements panel in Steam, without a console window.
q = Chr(34)
here = CreateObject("Scripting.FileSystemObject").GetParentFolderName(WScript.ScriptFullName)
CreateObject("WScript.Shell").Run q & WScript.Arguments(0) & q & " " & q & here & "\gta6-steam.mjs" & q & " watch", 0, False
