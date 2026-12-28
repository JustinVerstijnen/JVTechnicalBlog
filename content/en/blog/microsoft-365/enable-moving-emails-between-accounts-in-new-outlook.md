---
title: "Enable Moving Emails Between Accounts in New Outlook"
slug: "enable-moving-emails-between-accounts-new-outlook"
date: 2026-12-28
tags:
- Step by Step guides
categories:
- Microsoft 365
description: "Learn how to enable moving and copying emails between different accounts in the new Outlook using Exchange Online PowerShell and OWA mailbox policies."
hidden: false
---

In the new Outlook for Windows, moving or copying emails between different accounts is disabled by default for Microsoft 365 business accounts. This can be frustrating for users who regularly work with multiple mailboxes and want to organize their emails across different accounts. Users will get the following error while doing so:

[![jv-media-8555-b0a14ff2deb1.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/enable-moving-emails-between-accounts-new-outlook/jv-media-8555-b0a14ff2deb1.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/enable-moving-emails-between-accounts-new-outlook/jv-media-8555-b0a14ff2deb1.png)

"Can't move emails between accounts Your administrator has restricted moving emails to or from this account. Contact your administrator for details."

Luckily, Microsoft allows administrators to enable this functionality through Exchange Online PowerShell only. In this guide, I will show you how to configure the Outlook on the web (OWA) mailbox policies to allow users to move and copy emails between accounts.

---

## Why would moving emails between accounts be disabled?

Microsoft has disabled this functionality by default for enterprise accounts as part of its secure-by-default approach. Allowing users to move emails between different accounts could result in company information being transferred to another organization or even a personal mailbox. For example, a user could accidentally move an email containing sensitive company information from their work mailbox to their personal Outlook account. The risks with this are loss of data and company information ending up in unsecured mailboxes, out of scope of company policies.

Fortunately, we can change this behavior using the `ItemsToOtherAccountsEnabled` setting in the OWA mailbox policies. This setting controls whether users can move or copy email messages between different accounts.

| Value | Description |
| --- | --- |
| $true | Users can move and copy emails between accounts. |
| $false | Users cannot move or copy emails between accounts. This is the default setting |

An important detail is that this setting must be enabled for both the source and destination accounts when transferring messages between enterprise accounts. Moving messages between shared mailboxes and Microsoft 365 Groups within the same organization is not affected by this restriction, but counts when having accounts from multiple tenants.

In the GUI we have no such option to change this setting unfortunately:

[![jv-media-8555-3abd3dffd9e4.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/enable-moving-emails-between-accounts-new-outlook/jv-media-8555-3abd3dffd9e4.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/enable-moving-emails-between-accounts-new-outlook/jv-media-8555-3abd3dffd9e4.png)

---

## Step 1: Connect to Exchange Online PowerShell

First, we need to connect to Exchange Online PowerShell. If you have never used Exchange Online PowerShell before, you will need to install the `ExchangeOnlineManagement` module first. Open PowerShell and execute the following command:

{{< card code=true header="PowerShell" lang="powershell" >}}
Install-Module -Name ExchangeOnlineManagement
{{< /card >}}

This installs the Exchange Online PowerShell module for all users on your computer. Once the module is installed, connect to your Microsoft 365 tenant by using this command:

{{< card code=true header="PowerShell" lang="powershell" >}}
Connect-ExchangeOnline
{{< /card >}}

Sign in using an administrator account with the required Exchange Online permissions. After successfully authenticating, your PowerShell session will be connected to Exchange Online.

[![jv-media-8555-0c67432d2499.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/enable-moving-emails-between-accounts-new-outlook/jv-media-8555-0c67432d2499.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/enable-moving-emails-between-accounts-new-outlook/jv-media-8555-0c67432d2499.png)

---

## Step 2: Enable moving emails between accounts

Now that we are connected to Exchange Online, we can modify the OWA mailbox policies. Before making the change, it is useful to understand that a tenant can have multiple OWA mailbox policies. Instead of modifying only the default policy, we will configure all existing policies in the tenant. This way, users assigned to custom policies will also receive the new setting.

Let's first check what the current configuration is:

{{< card code=true header="Bash" lang="bash" >}}
Get-OwaMailboxPolicy | Format-Table Name, IsDefault, ItemsToOtherAccountsEnabled
{{< /card >}}

[![jv-media-8555-8bc24c41c187.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/enable-moving-emails-between-accounts-new-outlook/jv-media-8555-8bc24c41c187.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/enable-moving-emails-between-accounts-new-outlook/jv-media-8555-8bc24c41c187.png)

No status means that the option is disabled. We can now proceed by enabling this setting.

{{% alert title="Info" color="info" %}}
This change allows users covered by these policies to move or copy emails to other accounts, including external accounts. Make sure this is acceptable for your organization before enabling it.
{{% /alert %}}

Execute the following PowerShell command to enable the `ItemsToOtherAccountsEnabled` on all OWA policies:

{{< card code=true header="PowerShell" lang="powershell" >}}
Get-OwaMailboxPolicy | ForEach-Object {Set-OwaMailboxPolicy -Identity $_.Identity -ItemsToOtherAccountsEnabled $true}
{{< /card >}}

This command performs two actions:

1. `Get-OwaMailboxPolicy` retrieves all existing OWA mailbox policies in the tenant and pushes the output to the second command
2. `Set-OwaMailboxPolicy` enables the `ItemsToOtherAccountsEnabled` setting for each policy.

---

## Step 3: Verify the OWA mailbox policies

After modifying the policies, we can verify whether the setting has been enabled successfully. Execute the following command to check the current configuration:

{{< card code=true header="PowerShell" lang="powershell" >}}
Get-OwaMailboxPolicy | Format-Table Name, IsDefault, ItemsToOtherAccountsEnabled
{{< /card >}}

This command displays the following properties:

| Property | Description |
| --- | --- |
| Name | The name of the OWA mailbox policy. |
| IsDefault | Indicates whether the policy is the default policy. |
| ItemsToOtherAccountsEnabled | Indicates whether moving and copying emails between accounts is allowed. |

The important property here is `ItemsToOtherAccountsEnabled`.If everything is configured correctly, this property should display `True` for all policies we modified.

[![jv-media-8555-2cdb22eae18a.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/enable-moving-emails-between-accounts-new-outlook/jv-media-8555-2cdb22eae18a.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/enable-moving-emails-between-accounts-new-outlook/jv-media-8555-2cdb22eae18a.png)

Microsoft states that changes to OWA mailbox policies can take up to 60 minutes to take effect. After the policy has been applied, users should be able to move and copy emails between accounts in the new Outlook, provided the applicable policies for both accounts allow it.

---

## Step 4: Check which OWA policies are assigned to users

As an additional verification step, we can check which OWA mailbox policies are assigned to the mailboxes in our tenant. This is useful when working with multiple policies or when you want to verify that users have the correct configuration.

Execute the following command:

{{< card code=true header="PowerShell" lang="powershell" >}}
Get-CASMailbox -ResultSize Unlimited |
    Select-Object DisplayName, OwaMailboxPolicy |
    Format-Table -AutoSize
{{< /card >}}

This command retrieves the client access settings of all mailboxes and displays their assigned OWA mailbox policy. The output contains two columns:

[![jv-media-8555-dcb925bedbcc.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/enable-moving-emails-between-accounts-new-outlook/jv-media-8555-dcb925bedbcc.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/enable-moving-emails-between-accounts-new-outlook/jv-media-8555-dcb925bedbcc.png)

If the `OwaMailboxPolicy` property is empty, this does not necessarily mean that the mailbox has no policy. Exchange Online can apply the default policy through the mailbox plan when no policy is explicitly assigned.

With this information, you can verify whether users have an explicitly assigned policy and whether that policy has the correct setting enabled.

---

## Summary

By changing the `ItemsToOtherAccountsEnabled` setting in Exchange Online, we can allow users to move and copy emails between different accounts in the new Outlook. Configuring all existing OWA mailbox policies allows us to apply this functionality across the tenant without modifying individual mailboxes.

Thank you for reading this post and I hope it was helpful!

{{% alert title="Sources 📖" color="info" %}}
These sources helped me by writing and research for this post;

1. https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/get-started/supported-account-types
2. https://learn.microsoft.com/en-us/powershell/module/exchangepowershell/set-owamailboxpolicy
3. https://learn.microsoft.com/en-us/powershell/module/exchangepowershell/get-casmailbox
4. https://learn.microsoft.com/en-us/powershell/exchange/connect-to-exchange-online-powershell
{{% /alert %}}

{{< ads >}}

{{< article-footer >}}