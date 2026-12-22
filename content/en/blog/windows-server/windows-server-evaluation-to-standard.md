---
title: "Change Evaluation version to Standard/Datacenter version"
date: 2023-05-03
slug: "windows-server-evaluation-to-standard"
categories:
  - Windows Server
tags:
  - Step by Step guides
description: "When you install a fresh Windows Server installation from a .iso file, it will be installing the OS as a Evaluation version. When you want to activate the installation with a key you need to rebuild the OS and set the edition to Standard. Microsoft considers Standard and Standard Evaluation as different editions of Windows, because of this we have to change the edition before you can activate the installation. When you want to use the edition Datacenter, you can change the command to Datacenter which also works."
---

[![jv-media-71-d71aa2bbdb44.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/windows-server-evaluation-to-standard-71/jv-media-71-d71aa2bbdb44.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/windows-server-evaluation-to-standard-71/jv-media-71-d71aa2bbdb44.png)

You can download the ISO file for Windows Server 2025 Evaluation here: [https://www.microsoft.com/en-us/evalcenter/evaluate-windows-server-2025](https://www.microsoft.com/en-us/evalcenter/evaluate-windows-server-2025)

---

## Upgrade Evaluation to Datacenter/Standard

After finishing up the configuration of your server, we need to run a command to upgrade the edition of Windows Server. Open a command prompt window, and run the following command:

{{< card code=true header="**PowerShell**" lang="powershell" >}}
DISM /online /Set-Edition:ServerStandard /ProductKey:XXXXX-XXXXX-XXXXX-XXXXX-XXXXX /AcceptEula
{{< /card >}}

Here you have to use your own product key for Standard/Datacenter depending on your version. Replace this with the `XXXXX-XXXXX-XXXXXX-XXXXX-XXXXX`. Also, you can choose your target edition by changing the edition in the command:

- Windows Server Standard: `ServerStandard`
- Windows Server Datacenter: `ServerDatacenter`

[![jv-media-71-d71aa2bbdb44.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/windows-server-evaluation-to-standard-71/jv-media-71-d71aa2bbdb44.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/windows-server-evaluation-to-standard-71/jv-media-71-d71aa2bbdb44.png)

After executing the command and filling in a correct product code, Windows wants to restart the computer, where the upgrade command will be finished.

---

## Summary

When installing a Windows Server instance, your edition could be an evaluation version. This is considered as a different edition, and for some features, it must be upgraded.

Thank you for reading this post and I hope it was helpful!

{{< ads >}}

{{< article-footer >}}