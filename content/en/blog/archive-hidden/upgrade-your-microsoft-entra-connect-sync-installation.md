---
title: "Upgrade your Microsoft Entra Connect Sync installation"
slug: "upgrade-your-microsoft-entra-connect-sync-installation"
date: 2026-12-01
tags:
- Step by Step guides
categories: []
description: "Check your Microsoft Entra Connect Sync version, upgrade to a supported release, and enable application-based authentication before April 7, 2027."
hidden: false
---

Microsoft has announced an important deadline for organizations that use Microsoft Entra Connect Sync. Before `April 7, 2027`, every Microsoft Entra Connect Sync server must run version `2.6.84.0 or later` and use the modern application-based authentication. If either requirement is not met, all Microsoft Entra Connect synchronization services will stop working after the deadline. This means that changes from your on-premises Active Directory will no longer synchronize to Microsoft Entra ID.

In this post, I will show you how to check your current configuration, upgrade Microsoft Entra Connect Sync, enable application-based authentication, and ensure you don't have to expect downtime at or around  `April 7, 2027`

## What is changing?

Older Microsoft Entra Connect installations use a connector account with a username and password to authenticate to Microsoft Entra ID. Application-based authentication replaces this account with an application identity that uses OAuth 2.0 and a certificate. By default, Microsoft Entra Connect creates and manages the application and certificate for you. This includes automatic certificate rotation.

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

---

## Step 1: Check the current Microsoft Entra Connect version

First, sign in to the server that runs Microsoft Entra Connect Sync. Then open `Control Panel`, select `Programs`, and then select `Programs and Features`. Locate `Microsoft Entra Connect Sync` or `Azure AD Connect` in the list and check the installed version.

You can also check the version easily with PowerShell:

{{< card code=true header="**PowerShell**" lang="powershell" >}}
Get-ItemProperty `
    -Path "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*" |
    Where-Object {
        $_.DisplayName -like "*Microsoft Entra Connect*"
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
| Before 2.6.84.0 | Update your version, continue at step 2 |
| 2.6.84.0 or later | Nothing, you are up-to-date |

Do not stop after checking the version. A server can run a supported version while still using the legacy connector account. The authentication method must therefore be checked separately. I will do my best to explain as best as possible to help you.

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
| ServiceAccount | Migrate to application credential |
| Application | No further action required |

You can also check this in the GUI in the Microsoft Entra Connect wizard by following these steps:

1. Start Microsoft Entra Connect on the synchronization server
2. Select Configure
3. On the Additional tasks page, select View or export current configuration
4. Continue through the wizard and review the Microsoft Entra connector configuration

When application-based authentication is configured, the configuration contains an application client ID and certificate information. When legacy authentication is still used, the configuration shows the connector account name instead and further action is needed to prevent outage at or around the April 7 date.

---

## Step 3: Download the latest Microsoft Entra Connect version

If your version is not up-to-date, we must install the newest version available from the Microsoft Entra admin center at https://entra.microsoft.com.

In the Microsoft Entra admin center, browse to `Entra Connect` and open `Connect sync`. Click here on `Download the latest Microsoft Entra Connect Sync version`.

[![jv-media-8545-949e9ab287c2.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-949e9ab287c2.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/upgrade-your-microsoft-entra-connect-sync-installation/jv-media-8545-949e9ab287c2.png)

Place the installer on the Microsoft Entra Connect server to prepare the installation/upgrade of the software.

---

## Step 4: Upgrade Microsoft Entra Connect Sync

Before continuing, close the **Synchronization Service Manager**, **Synchronization Rules Editor**, and Microsoft Entra Connect wizard if they are open.

Running the installer changes the synchronization service and can start synchronization activities after the upgrade. Perform this step during the planned maintenance window.

1. Copy the downloaded MSI file to the Microsoft Entra Connect server.
2. Right-click the installer and select **Run as administrator**.
3. Accept the license terms.
4. Select **Upgrade** when the installer detects the existing installation.
5. Sign in with an account that has the **Hybrid Identity Administrator** role when requested.
6. Review the existing configuration shown by the wizard.
7. Complete the upgrade.

A manual interactive upgrade of a supported version can also configure the Microsoft Entra Connect-managed application identity and certificate. However, existing servers are not always switched automatically. Check the authentication method again after the upgrade.

If you have multiple Microsoft Entra Connect servers, upgrade the staging server first. Verify its configuration and synchronization results before switching it to active mode and upgrading the previous active server.

## Step 5: Enable application-based authentication

If **ConnectorIdentityType** still shows **ServiceAccount**, enable application-based authentication manually:

1. Start **Microsoft Entra Connect** on the synchronization server.
2. Select **Configure**.
3. On the **Additional tasks** page, select **Configure application-based authentication to Microsoft Entra ID**.
4. Select **Next**.
5. Sign in with an account that has the **Hybrid Identity Administrator** role.
6. Follow the prompts to configure the default Microsoft Entra Connect-managed application and certificate.
7. Complete the wizard.

The default option lets Microsoft Entra Connect create and manage the application and certificate. Microsoft Entra Connect generates certificates with a 90-day lifetime and uses the synchronization scheduler to check and rotate them.

Make sure the Microsoft Entra Connect Sync scheduler remains enabled. Automatic certificate rotation cannot take place while the scheduler is suspended.

## Step 6: Verify the new authentication configuration

After completing the wizard, open PowerShell as administrator and run the check again:

{{< card code=true header="**PowerShell**" lang="powershell" >}}
Get-ADSyncEntraConnectorCredential
{{< /card >}}

The expected result is:

{{< card code=true header="**Plain text**" lang="text" >}}
ConnectorIdentityType : Application
{{< /card >}}

You can also start the Microsoft Entra Connect wizard and select **View or export current configuration**. The configuration should now contain:

- An application client ID
- Certificate information
- The certificate thumbprint
- The certificate validity period
- The certificate management method
- The automatic rotation status

The default configuration should show that the certificate is managed by Microsoft Entra Connect.

## Step 7: Test synchronization

After the upgrade and authentication change, start a delta synchronization:

{{< card code=true header="**PowerShell**" lang="powershell" >}}
Start-ADSyncSyncCycle -PolicyType Delta
{{< /card >}}

Check the synchronization scheduler:

{{< card code=true header="**PowerShell**" lang="powershell" >}}
Get-ADSyncScheduler
{{< /card >}}

Confirm that:

- **SyncCycleEnabled** is set to `True`.
- The last synchronization cycle completed successfully.
- The next synchronization cycle is scheduled.

Finally, open **Synchronization Service Manager** and select **Operations**. Check that the most recent imports, synchronizations, and exports completed with a **success** status.

If synchronization has already stopped because the April 7, 2027 deadline has passed, install the latest Microsoft Entra Connect version and configure application-based authentication. Microsoft states that synchronization functionality is restored after completing these actions.

## Summary

Organizations using Microsoft Entra Connect Sync must upgrade to version 2.6.84.0 or later and configure application-based authentication before April 7, 2027. Start by checking both the installed version and `ConnectorIdentityType`, install the latest release from the Microsoft Entra admin center, enable application-based authentication through the Microsoft Entra Connect wizard, and complete the process by verifying a successful synchronization cycle.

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
