---
title: "Show Last Logged In Users on Windows with Intune"
slug: "show-last-logged-in-users-windows-intune"
date: 2025-12-15
tags:
- Step by Step guides
- AI Generated Content
categories: []
description: "Configure Microsoft Intune to display previously signed-in users on shared Windows computers and make switching between accounts easier, eliminating the need to fill in the account details every time, just the password or Windows Hello verification."
hidden: false
---

When multiple employees share the same Windows computer, signing in can become a repetitive task. Users often have to select "Other user" and enter their complete email address before they can sign in. This is especially inconvenient in environments such as warehouses,and other workplaces where several employees use the same devices throughout the day.

Fortunately, we can configure the Windows sign-in experience using Microsoft Intune. By adjusting a few configuration settings, we can display previously signed-in users and enable Fast User Switching.

In this post, I will explain how to configure these settings using an Intune Configuration Profile.

---

## The solution described

Imagine a situation like a warehouse where multiple employees share one or two Windows computers. Throughout the day, employees regularly sign in with their own accounts. Normally, users may need to select "Other user" and enter their complete email address every time they sign in.

With Microsoft Intune, we can improve this experience by displaying the last signed-in users and allowing Fast User Switching. This makes it easier for employees to switch between accounts without repeatedly entering their usernames, increasing some user experience.

We can configure this behavior using four settings in the Microsoft Intune Settings Catalog:

| Configuration setting | Value | Description |
| --- | --- | --- |
| Enumerate local users on domain-joined computers | Enabled | Allows local user accounts to appear on the sign-in screen of domain-joined computers. |
| Do not enumerate connected users on domain-joined computers | Disabled | Allows connected users to be enumerated on domain-joined computers. |
| Interactive Logon Do Not Display Last Signed In | Disabled | Displays the last signed-in user's account on the Windows sign-in screen. |
| Hide Fast User Switching | Disabled | Allows users to switch between Windows accounts without signing out first. |

For example, when an employee finishes working on a shared warehouse computer, another employee can select an available account or use Fast User Switching instead of always entering a complete email address.

Keep in mind that these settings do not guarantee that all previously signed-in Microsoft Entra ID accounts will be displayed. Users still need to authenticate using their configured sign-in method.

The settings described in this guide are device-based configurations, so I recommend assigning the policy to a device group.

---

## Creating the Configuration Profile

First, open the Microsoft Intune Admin Center at [https://intune.microsoft.com.](https://intune.microsoft.com.) Navigate to ``` Devices``, then to   ```Manage devices`and click`Configuration`.

On this blade select `+ Create` and then `New policy` and click Windows 10 and later by using the Settings catalog and click `Create`.

[![jv-media-8552-6847b23e89d4.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/show-last-logged-in-users-windows-intune/jv-media-8552-6847b23e89d4.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/show-last-logged-in-users-windows-intune/jv-media-8552-6847b23e89d4.png)

Now give the policy a descriptive name and description.

[![jv-media-8552-f7299ae25ef9.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/show-last-logged-in-users-windows-intune/jv-media-8552-f7299ae25ef9.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/show-last-logged-in-users-windows-intune/jv-media-8552-f7299ae25ef9.png)

Click `Next` to continue. On the `Configuration settings` page, click `+ Add settings`. We will add the four settings to our configuration profile. To do this, search the configurations in the Settings Picker, and then set them as following:

| Configuration setting | Value |
| --- | --- |
| Enumerate local users on domain-joined computers | Enabled |
| Do not enumerate connected users on domain-joined computers | Disabled |
| Interactive Logon Do Not Display Last Signed In | Disabled |
| Hide Fast User Switching | Disabled |

[![jv-media-8552-9d1330050cc8.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/show-last-logged-in-users-windows-intune/jv-media-8552-9d1330050cc8.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/show-last-logged-in-users-windows-intune/jv-media-8552-9d1330050cc8.png)

When the settings are as configured above, we can advance to the `Assignments`. Here select `+ Add groups`.

Choose the Microsoft Entra ID security group containing your shared computers. I recommend using a dedicated device group instead of assigning this configuration to all Windows devices, so this does not apply to personal devices belonging to one user only.

[![jv-media-8552-f9ebfce770c0.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/show-last-logged-in-users-windows-intune/jv-media-8552-f9ebfce770c0.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/show-last-logged-in-users-windows-intune/jv-media-8552-f9ebfce770c0.png)

Click `Next` and review the configuration. Finally, select `Create`. The configuration profile is now created and assigned to the selected devices. This should be active in a few minutes and after a restart.

---

## The result

After applying the configuration, Windows will display the previously signed-in accounts instead of always requiring users to enter their complete email address. This helps those user alot by simply clicking their user and confirming by filling the password, PIN or other Windows Hello method.

[![jv-media-8552-c8c7a881736a.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/show-last-logged-in-users-windows-intune/jv-media-8552-c8c7a881736a.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/show-last-logged-in-users-windows-intune/jv-media-8552-c8c7a881736a.png)

If your goal is to display multiple Microsoft Entra ID accounts simultaneously, test the behavior on your specific Windows deployment before rolling out the configuration to all shared computers.

Also keep in mind that displaying usernames on shared computers makes account names visible to anyone who can access the sign-in screen.

---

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