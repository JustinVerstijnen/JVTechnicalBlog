---
title: "Show Last Logged In Users on Windows with Intune"
slug: "show-last-logged-in-users-windows-intune"
date: 2025-12-15
tags:
- Step by Step guides
categories: []
description: "Configure Microsoft Intune to display previously signed-in users on shared Windows computers and make switching between accounts easier, eliminating the need to fill in the account details every time, just the password or Windows Hello verification."
hidden: false
---

When multiple employees share the same Windows computer, signing in can become a repetitive task. Users often have to select "Other user" and enter their complete email address before they can sign in. This is especially inconvenient in environments such as warehouses,and other workplaces where several employees use the same devices throughout the day.

Fortunately, we can configure the Windows sign-in experience using Microsoft Intune. By adjusting a few configuration settings, we can display previously signed-in users and enable Fast User Switching.

In this post, I will explain how to configure these settings using an Intune Configuration Profile.

---

## What do we want to achieve?

Imagine a situation like a warehouse where multiple employees share one or two Windows computers. Throughout the day, employees regularly sign in with their own accounts. Normally, users may need to select "Other user" and enter their complete email address every time they sign in.

With Microsoft Intune, we can improve this experience by displaying the last signed-in users and allowing Fast User Switching. This makes it easier for employees to switch between accounts without repeatedly entering their usernames, increasing some user experience.

We can configure this behavior using four settings in the Microsoft Intune Settings Catalog.

| Configuration setting | Value | Description |
| --- | --- | --- |
| Do not enumerate connected users on domain-joined computers | Disabled | Allows connected users to be enumerated on domain-joined computers. |
| Enumerate local users on domain-joined computers | Enabled | Allows local user accounts to appear on the sign-in screen of domain-joined computers. |
| Interactive Logon Do Not Display Last Signed In | Disabled | Displays the last signed-in user's account on the Windows sign-in screen. |
| Hide Fast User Switching | Disabled | Allows users to switch between Windows accounts without signing out first. |

For example, when an employee finishes working on a shared warehouse computer, another employee can select an available account or use Fast User Switching instead of always entering a complete email address.

Keep in mind that these settings do not guarantee that all previously signed-in Microsoft Entra ID accounts will be displayed. Users still need to authenticate using their configured sign-in method.

The settings described in this guide are device-based configurations, so I recommend assigning the policy to a device group.

---

## Step 1: Create the Configuration Profile

First, open the Microsoft Intune Admin Center at [https://intune.microsoft.com.](https://intune.microsoft.com.) Navigate to `Devices``, then to  `Manage devices` and click `Configuration`.

On this blade select `+ Create` and then `New policy` and click Windows 10 and later by using the Settings catalog and click `Create`.

Now give the policy a descriptive name and description.

*PLACEHOLDER FOTO

Click "Next" to continue.

On the "Configuration settings" page, click "+ Add settings".

We will add four settings to our configuration profile.

### Configure user enumeration

In the Settings Picker, navigate to:

"Administrative Templates" > "System" > "Logon"

Select:

- "Do not enumerate connected users on domain-joined computers"

Configure this setting as:

**Disabled**

Next, search for:

"Enumerate local users on domain-joined computers"

Add this setting to the profile and configure it as:

**Enabled**

These settings control the enumeration of connected and local users on domain-joined Windows devices.

### Configure the last signed-in user

Next, search for:

"Interactive Logon Do Not Display Last Signed In"

This setting is available under:

"Local Policies Security Options"

Configure the setting as:

**Disabled**

Disabling this policy allows Windows to display the last signed-in user's name and sign-in tile.

This is particularly useful when employees regularly return to the same shared computer.

### Enable Fast User Switching

Finally, search for:

"Hide Fast User Switching"

This setting is available under:

"Windows Logon"

Configure it as:

**Disabled**

This allows users to access the Fast User Switching functionality.

Once all four settings are configured, the profile should contain the following configuration:

| Category | Setting | Configuration |
| --- | --- | --- |
| Administrative Templates > System > Logon | Do not enumerate connected users on domain-joined computers | Disabled |
| Administrative Templates > System > Logon | Enumerate local users on domain-joined computers | Enabled |
| Local Policies Security Options | Interactive Logon Do Not Display Last Signed In | Disabled |
| Windows Logon | Hide Fast User Switching | Disabled |

Click "Next" to continue.

## Step 3: Assign the policy to shared computers

Now we need to assign the configuration profile to our Windows devices.

On the "Assignments" page, select "Add groups".

Choose the Microsoft Entra ID security group containing your shared computers.

For example:

**SG-INTUNE-Shared-WindowsDevices**

I recommend using a dedicated device group instead of assigning this configuration to all Windows devices.

This allows us to apply the configuration only to computers where multiple employees regularly sign in.

Click "Next" and review the configuration.

Finally, select "Create".

The configuration profile is now created and assigned to the selected devices.

## Step 4: Verify the configuration

After creating the policy, we need to verify that it has been applied successfully.

Open the Microsoft Intune Admin Center and navigate to:

"Devices" > "Manage devices" > "Configuration"

Select the configuration profile we just created.

Check the device assignment and configuration status.

Once the policy has been applied successfully, we can test the Windows sign-in experience.

On a shared Windows computer:

1. Sign in using the first employee account.
2. Sign out of Windows.
3. Verify that the previously signed-in account is displayed.
4. Sign in using another employee account.
5. Test the available account selection and switching options.

The last signed-in user should now be visible, provided no other policy overrides this behavior.

The exact list of accounts displayed depends on the device's domain-join configuration, available user accounts, and other Windows sign-in policies.

## What is the result?

After applying the configuration, Windows can display the previously signed-in account instead of always requiring users to enter their complete email address.

Users can also access Fast User Switching when the functionality is available.

For shared retail computers, this improves the daily sign-in experience.

Employees who regularly use the same computer can select an available account and continue authenticating without manually entering their username every time.

One important distinction is that these four settings do not guarantee a complete list of all previously signed-in Microsoft Entra ID users. They control specific parts of the Windows sign-in experience, including the last signed-in account, local account enumeration, and user switching.

If your goal is to display multiple Microsoft Entra ID accounts simultaneously, test the behavior on your specific Windows deployment before rolling out the configuration to all shared computers.

Also keep in mind that displaying usernames on shared computers makes account names visible to anyone who can access the sign-in screen.

## Summary

By combining four Windows configuration settings in Microsoft Intune, we can improve the sign-in experience on shared Windows computers. Users can see the last signed-in account, access available account selection options, and switch between Windows sessions more conveniently. This is particularly useful for retail stores and other environments where employees frequently share computers.

Thank you for reading this post and I hope it was helpful!

{{% alert title="Sources 📖" color="info" %}}
These sources helped me by writing and research for this post;

1. https://learn.microsoft.com/en-us/intune/device-configuration/settings-catalog/configure-admx-templates-windows
2. https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-admx-logon
3. https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-windowslogon
4. https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-localpoliciessecurityoptions
5. https://learn.microsoft.com/en-us/intune/device-configuration/settings-catalog/
{{% /alert %}}

{{< ads >}}

{{< article-footer >}}