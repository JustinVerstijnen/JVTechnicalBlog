---
title: "Upgrade your Microsoft Entra Connect Sync installation"
slug: "upgrade-your-microsoft-entra-connect-sync-installation"
date: 2026-12-01
tags:
- Step by Step guides
categories:
- Microsoft Entra
description: "Check your Microsoft Entra Connect Sync version, upgrade to a supported release, and enable application-based authentication before April 7, 2027. In this guide, I will dive into how to solve those 2 before the retirement date."
hidden: false
---

Microsoft has announced an important deadline for organizations that use Microsoft Entra Connect Sync. Before `April 7, 2027`, every Microsoft Entra Connect Sync server must run version `2.6.84.0 or later` and use the modern application-based authentication. If either requirement is not met, all Microsoft Entra Connect synchronization services will stop working after the deadline. This means that changes from your on-premises Active Directory will no longer synchronize to Microsoft Entra ID.

In this post, I will show you how to check your current configuration, upgrade Microsoft Entra Connect Sync, enable application-based authentication, and ensure you don't have to expect downtime at or around  `April 7, 2027`

## The updates and changes described?

Older Microsoft Entra Connect installations use a connector account with a username and password (Basic authentication) to authenticate to Microsoft Entra ID. Application-based authentication replaces this account with an application identity that uses OAuth 2.0 and a certificate. By default, Microsoft Entra Connect creates and manages the application and certificate for you. This includes automatic certificate rotation.

To remain operational after this April 7, 2027 date, your server must meet both requirements:

| Requirement | Required configuration |
| --- | --- |
| Microsoft Entra Connect Sync version | Version 2.6.84.0 or later |
| Authentication method | Application-based authentication |
| Deadline | April 7, 2027 |

Although version `2.6.84.0` is the minimum required version before this date, you should install the latest available Microsoft Entra Connect release instead of specifically installing this minimum version.

---

## Requirements

- Correct permissions on the server
- Correct permissions on Entra ID with at least the Hybrid Identity Administrator role
- The server supports TLS 1.2
- The server has at least .NET Framework 4.7.2 installed
- Recent backup or snapshot of the Microsoft Entra Connect server

My advice is to perform both of the possible upgrades outside of business hours to prevent possible disruption.

---

## Step 1: Check the current Microsoft Entra Connect version

First, sign in to the server that runs Microsoft Entra Connect Sync. Then right-click Start, and click `Apps and Features`. Locate `Microsoft Entra Connect Sync` or `Azure AD Connect` in the list and check the installed version.

[![jv-media-8545-17283a32a90d.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-17283a32a90d.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-17283a32a90d.png)

You can also check the version easily with PowerShell:

{{< card code=true header="**PowerShell**" lang="powershell" >}}
Get-ItemProperty `
    -Path "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*" |
    Where-Object {
        $_.DisplayName -like "*Connect*"
    } |
    Select-Object DisplayName, DisplayVersion
{{< /card >}}

The result should show the installed product and version, for example:

{{< card code=true header="**Plain text**" lang="text" >}}
DisplayName                     DisplayVersion
-----------                     --------------
Microsoft Entra Connect         2.6.79.0
{{< /card >}}

[![jv-media-8545-9d9e21aa28ce.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-9d9e21aa28ce.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-9d9e21aa28ce.png)

In my case this shows version 2.6.79.0, which means we have to upgrade our version. To give you a sort of decision table:

| Version number | Preferred action |
| --- | --- |
| Before 2.6.84.0 | Update your version, step 3 must be performed |
| 2.6.84.0 or later | Nothing, you are up-to-date |

Do not stop after checking the version. A server can run a supported version while still using the legacy connector account. The authentication method must therefore be checked separately. I will do my best to explain as best as possible to help you to check this.

---

## Step 2: Check the current authentication method

Open PowerShell as administrator on the Microsoft Entra Connect server and run:

{{< card code=true header="**PowerShell**" lang="powershell" >}}
Get-ADSyncEntraConnectorCredential
{{< /card >}}

This gives a result of what credential is being used: Application or ServiceAccount

[![jv-media-8545-cbd9614cb3c7.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-cbd9614cb3c7.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-cbd9614cb3c7.png)

| ConnectorIdentityType | Recommended action |
| --- | --- |
| ServiceAccount | Migrate to application credential, step 5 must be performed |
| Application | No further action required |

You can also check this in the GUI in the Microsoft Entra Connect wizard by following these steps:

1. Start Microsoft Entra Connect on the synchronization server
2. Select Configure
3. On the Additional tasks page, select View or export current configuration
4. Continue through the wizard and review the Microsoft Entra connector configuration

When application-based authentication is configured, the configuration contains an application client ID and certificate information. When legacy authentication is still used, the configuration shows the connector account name instead and further action is needed to prevent outage at or around the April 7 date.

If you updated the Microsoft Entra Connect Sync software in the last 12 months from today, big change you already updated this connector type but better safe than sorry.

{{< ads >}}

---

## Step 3: Download the latest Microsoft Entra Connect version

If your version is not up-to-date, we must install the newest version available from the Microsoft Entra admin center at https://entra.microsoft.com.

In the Microsoft Entra admin center, browse to `Entra Connect` and open `Connect sync`. Click here on `Download the latest Microsoft Entra Connect Sync version`.

[![jv-media-8545-949e9ab287c2.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-949e9ab287c2.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-949e9ab287c2.png)

Place the `AzureADConnect.msi` installer on the Microsoft Entra Connect server to prepare the installation/upgrade of the software.

[![jv-media-8545-d83c63955f29.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-d83c63955f29.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-d83c63955f29.png)

And if needed, you can check the version of the downloaded file on the `Details` tab.

---

## Step 4: Upgrade Microsoft Entra Connect Sync

Now we can start the upgrade of Microsoft Entra Connect Sync. Close the all related software to Azure AD/Entra Connect, such as:

- Synchronization Service Manager
- Synchronization Rules Editor
- Microsoft Entra Connect wizard

Then navigate to your Microsoft Entra Connect server and run the just downloaded `AzureADConnect.msi` installer as Administrator.

[![jv-media-8545-96ce7c03463f.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-96ce7c03463f.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-96ce7c03463f.png)

Accept any terms if presented and proceed to Upgrade the installation of Microsoft Entra Connect Sync. Click the green `Upgrade` button to start the authentication process. Then fill in the credentials of your at least `Hybrid Identity Administrator` privileged account.

[![jv-media-8545-0ed9b021ae49.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-0ed9b021ae49.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-0ed9b021ae49.png)

Then complete the login prompts and further authentication. After this we get the question to start the actual upgrade which we must confirm:

[![jv-media-8545-5566c36fa55c.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-5566c36fa55c.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-5566c36fa55c.png)

Now the actual upgrade will be performed and the syncing process will not work during this action. After around 5-10 minutes (in my case) the upgrade will be succeeded:

[![jv-media-8545-da1d4ab0d0ed.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-da1d4ab0d0ed.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-da1d4ab0d0ed.png)

Now we have updated our version to the newest available version which is `2.6.92.0` in my case. Let's check this again:

{{< card code=true header="**PowerShell**" lang="powershell" >}}
Get-ItemProperty `
    -Path "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*" |
    Where-Object {
        $_.DisplayName -like "*Connect*"
    } |
    Select-Object DisplayName, DisplayVersion
{{< /card >}}

Now the software is updated and confirmed.

[![jv-media-8545-c233e9a76994.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-c233e9a76994.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-c233e9a76994.png)

---

## Step 5: Enable application-based authentication

Now we have updated the software itself, we could also upgrade the authentication to use application-based authentication (OAuth 2.0). During Step 2, you have checked the type of credential used in your environment. If this showed `ServiceAccount`, enable application-based authentication which I will describe how to perform. If this already shows `Application`, you may skip this step and go to Step 6.

Open the Microsoft Entra Connect wizard and click `Configure` to change the synchronization options. Here click `Configure application-based authentication to Microsoft Entra ID`

[![jv-media-8545-7412dee12a11.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-7412dee12a11.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-7412dee12a11.png)

After this we have to sign in and complete further authentication. The setup of this authentication will happen automatically, where Microsoft Entra Connect will create and manage the application and certificate. Microsoft Entra Connect generates certificates with a 90-day lifetime and uses the synchronization scheduler to check and rotate them. Just a little background information about this.

After that close any Microsoft Entra Connect windows to make sure the services are running and synchronization works again. Then to check the configuration afterwards, open PowerShell as administrator and run the check again:

{{< card code=true header="**PowerShell**" lang="powershell" >}}
Get-ADSyncEntraConnectorCredential
{{< /card >}}

The expected result is:

{{< card code=true header="**Plain text**" lang="text" >}}
ConnectorIdentityType : Application
{{< /card >}}

If this shows `Application`, we have updated the authentication correctly. If this still shows `ServiceAccount`, something went wrong and try following the steps again, maybe you missed something.

---

## Step 6: Test synchronization

After the upgrade and possible authentication change, we can check if the solution still works by starting a delta synchronization:

{{< card code=true header="**PowerShell**" lang="powershell" >}}
Start-ADSyncSyncCycle -PolicyType Delta
{{< /card >}}

If this fires a Success notification, everything works properly and synchronization to Entra ID is working as expected.

[![jv-media-8545-4c3f439b56d2.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-4c3f439b56d2.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-4c3f439b56d2.png)

If synchronization has already stopped because the April 7, 2027 deadline has passed, install the latest Microsoft Entra Connect version and configure application-based authentication. Microsoft states that synchronization functionality is restored after completing these actions. But luckily, we still have enough time available till that date at the time of writing.

---

## Summary

Organizations using Microsoft Entra Connect Sync must upgrade to version 2.6.84.0 or later and configure application-based authentication before April 7, 2027. Start by checking both the installed version and `ConnectorIdentityType`, install the latest release from the Microsoft Entra admin center, enable application-based authentication through the Microsoft Entra Connect wizard, and complete the process by verifying a successful synchronization cycle.

There are 2 things thay may require action:

- Update to at least version 2.6.84.0
- Upgrade the authentication to Application-based authentication (OAuth 2.0)

Thank you for reading this post and I hope it was helpful!

{{% alert title="Sources 📖" color="info" %}}
These sources helped me by writing and research for this post;

1. https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/harden-update-ad-fs-pingfederate
2. https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/authenticate-application-id
3. https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-upgrade-previous-version
4. https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/reference-connect-version-history
5. https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-install-prerequisites
{{% /alert %}}

{{< ads >}}

{{< article-footer >}}