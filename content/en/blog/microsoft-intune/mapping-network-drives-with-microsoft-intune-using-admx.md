---
title: "Mapping Network Drives with Microsoft Intune using ADMX"
slug: "mapping-network-drives-with-microsoft-intune-using-admx"
date: 2026-12-31
tags:
- Step by Step guides
categories:
- Microsoft Intune
description: "In this post, I will dive into how to map traditional SMB network drives on Windows devices with Microsoft Intune by importing and configuring a custom ADMX policy and how to configure the drives through there."
hidden: false
---

When moving from traditional Active Directory management to Microsoft Intune in combination with Microsoft Entra, there are still some Group Policy configurations that we somehow need to replace. Network drive mappings are a good example, which are not really

In a traditional environment, we would normally configure drive mappings through Group Policy Preferences. On Microsoft Entra joined devices managed with Intune, those Group Policies are no longer available.

Fortunately, Windows supports ADMX-backed policies through MDM. In this post, I will show how we can use a custom Drive Mapping ADMX template to deploy traditional SMB network drives with Microsoft Intune.

---

## How does this work?

ADMX files define Administrative Template policy settings like it was on Active Directory:

- The ADMX file contains the policy definitions
- The ADML file contains the language-specific text displayed to administrators

Intune allows custom ADMX and ADML templates to be imported. Once imported, the settings from the template can be used in an Intune configuration profile and deployed to Windows devices.

For our drive mappings, we can therefore use an ADMX template that defines Windows drive letters and their corresponding UNC paths.

For example:

- H: -> \\jv-file-srv01\home
- P: -> \\jv-file-srv01\projects
- S: -> \\jv-file-srv01\scans

The actual SMB file server must of course still be reachable from the Windows device. Intune is responsible for delivering the configuration, not for providing connectivity to the file server. If you work with Entra joined endpoints, but have SMB shares running on the Active Directory, I would advise you to look into Kerberos Cloud Trust: [https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/deploy/hybrid-cloud-kerberos-trust?tabs=intune](https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/deploy/hybrid-cloud-kerberos-trust?tabs=intune)

---

## Requirements

For this configuration, we need:

- About 25 minutes of your time
- Windows devices managed through Microsoft Intune
- Access to the Microsoft Intune admin center at https://intune.microsoft.com
- An account with sufficient permissions to manage configuration policies
- Network and authentication access to the SMB file server
- UNC paths for the shares we want to map

---

## Step 1: Download the Drive Mapping ADMX files

First, download the Drive Mapping template from here:

<a class="btn btn-primary" href="https://github.com/JustinVerstijnen/DriveMappingsADMX" target="_blank" rel="noreferrer">Download ADMX template</a>

The package contains the ADMX policy definition and its accompanying ADML language file. We need both files because Intune imports the policy definition together with its language resources.

Extract the downloaded package before continuing. You should now have the files required for importing the custom Administrative Template into Intune. Let's advance to step 2.

---

## Step 2: Import the Windows ADMX

Before we can import the Drive Maps files, we first need to import the Windows ADMX files. This is a dependency for the drive mappings settings to actually apply. You can find these files in your own Windows installation (or a random reference PC) or [download them here](https://www.microsoft.com/en-us/download/details.aspx?id=108847):

{{< card code=true header="Plain text" lang="text" >}}
C:\Windows\PolicyDefinitions\Windows.admxC:\Windows\PolicyDefinitions\en-US\Windows.adml
{{< /card >}}

Copy those files out of the Windows folder and open the [Microsoft Intune admin center](https://intune.microsoft.com) and navigate to `Devices`, then to `Windows` and click `Configuration`.

From there click the `Import ADMX` tab, and click the `+ Import` button. Here select the just copied ADMX and ADML files:

[![jv-media-8554-ffcb9e72ce3e.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/mapping-network-drives-with-microsoft-intune-using-admx/jv-media-8554-ffcb9e72ce3e.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/mapping-network-drives-with-microsoft-intune-using-admx/jv-media-8554-ffcb9e72ce3e.png)

Then click `Next` and finish the wizard, the files will be imported by Intune and available for use in some minutes.

[![jv-media-8554-ecafa1c2b165.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/mapping-network-drives-with-microsoft-intune-using-admx/jv-media-8554-ecafa1c2b165.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/mapping-network-drives-with-microsoft-intune-using-admx/jv-media-8554-ecafa1c2b165.png)

Now that the Windows ADMX is available we can advance to the next step.

{{< ads >}}

---

## Step 3: Import the Drive Maps ADMX

Now we need to import the actual Drive Mappings files. Once again open the [Microsoft Intune admin center](https://intune.microsoft.com) and navigate to `Devices`, then to `Windows` and click `Configuration`.

From there click the `Import ADMX` tab again, and click the `+ Import` button. Here select the just downloaded ADMX and ADML files:

[![jv-media-8554-b37e46cd3c30.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/mapping-network-drives-with-microsoft-intune-using-admx/jv-media-8554-b37e46cd3c30.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/mapping-network-drives-with-microsoft-intune-using-admx/jv-media-8554-b37e46cd3c30.png)

Then click `Next` and finish the wizard, the files will be again imported by Intune and available for use in some minutes.

[![jv-media-8554-c036142d8757.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/mapping-network-drives-with-microsoft-intune-using-admx/jv-media-8554-c036142d8757.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/mapping-network-drives-with-microsoft-intune-using-admx/jv-media-8554-c036142d8757.png)

Now we can proceed by creating the policy.

---

## Step 4: Create the configuration profile

Once the template has successfully been imported, we can create a configuration profile using its settings. We now need to define the actual drive letters and SMB paths of the folders. In the [Microsoft Intune admin center](https://intune.microsoft.com), navigate to `Devices`  , then to  `Windows`  and click `Configuration`. Create a new policy here using Windows 10 and later and Templates:

[![jv-media-8554-823e0338535f.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/mapping-network-drives-with-microsoft-intune-using-admx/jv-media-8554-823e0338535f.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/mapping-network-drives-with-microsoft-intune-using-admx/jv-media-8554-823e0338535f.png)

Select the `Imported Administrative Templates` section to make use of the settings we just imported and click `Create.`Provide a descriptive name and description:

[![jv-media-8554-b5f4477a1af3.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/mapping-network-drives-with-microsoft-intune-using-admx/jv-media-8554-b5f4477a1af3.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/mapping-network-drives-with-microsoft-intune-using-admx/jv-media-8554-b5f4477a1af3.png)

Then click `Next` to go to the next tab and select `User configuration` and open the  ``Network Drive Mappings` folder.

[![jv-media-8554-dabfeff4ad5f.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/mapping-network-drives-with-microsoft-intune-using-admx/jv-media-8554-dabfeff4ad5f.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/mapping-network-drives-with-microsoft-intune-using-admx/jv-media-8554-dabfeff4ad5f.png)

Here you can configure which drive letter to use and the corresponding server path. Let's say, we want to configure the Home folder (H:\):

[![jv-media-8554-c383feb50206.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/mapping-network-drives-with-microsoft-intune-using-admx/jv-media-8554-c383feb50206.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/mapping-network-drives-with-microsoft-intune-using-admx/jv-media-8554-c383feb50206.png)

Make sure the endpoint can connect to the fileserver and authentication actually works. If having Entra joined (no AD servers) endpoints, you may want to also configure Kerberos Cloud Trust.

Then advance and assign the policy to the users which need to access the Home folder. As this is a User Configuration setting, you must define users. An addition is that users get specfic security to the network drives for authentication.

My advice is to create separate policies for every network drive, so you can define per drive which users get them.

---

## Step 5: Verify the drive mapping

Once the policy has applied, the computer must be restarted before the drive will pop-up in the File Explorer. The configured network drive should now be visible with the drive letter that was configured in the Intune policy.

[![jv-media-8554-50dace93d470.png](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/mapping-network-drives-with-microsoft-intune-using-admx/jv-media-8554-50dace93d470.png)](https://sajvwebsiteblobstorage.blob.core.windows.net/blog/mapping-network-drives-with-microsoft-intune-using-admx/jv-media-8554-50dace93d470.png)

---

## Why ADMX instead of a PowerShell script?

You could deploy drive mappings using PowerShell, but using an ADMX-backed policy keeps the configuration inside Intune's policy management model. ADMX-backed policies allow settings normally represented by Administrative Templates to be exposed through MDM. Windows then processes these policies through the Policy configuration service provider instead of requiring the traditional Group Policy infrastructure.

In my experience this option works a lot better than creating PowerShell scripts for the drives. It also makes the drive mappings easier to manage as configuration rather than relying on a script that needs to create the mappings separately. Also PowerShell scripts cannot be changed that easy through the Intune portal, requires you to re-upload the script again after a change.

---

## Summary

Traditional network drives can still be used on Microsoft Entra joined and Intune-managed Windows devices. By importing a custom Drive Mapping ADMX and ADML template into Intune, we can expose drive mapping settings as an Intune configuration policy and assign the required drive letters and UNC paths to our users or devices. This can be especially useful during a transition from traditional Active Directory management to cloud-native endpoint management while SMB file shares are still in use.

In my opinion this is the best scenario to add SMB network drives to your Entra joined endpoints. I have tried multiple setups and concluded that this works te best, at least for my requirements, but also requires you to configure Kerberos Cloud Trust.

Thank you for reading this post and I hope it was helpful!

{{% alert title="Sources 📖" color="info" %}}
These sources helped me by writing and research for this post;

1. https://learn.microsoft.com/en-us/intune/device-configuration/settings-catalog/import-custom-admx-templates
2. https://learn.microsoft.com/en-us/windows/client-management/understanding-admx-backed-policies
{{% /alert %}}

{{< ads >}}

{{< article-footer >}}