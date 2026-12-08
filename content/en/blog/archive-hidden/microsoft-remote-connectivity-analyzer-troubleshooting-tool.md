---
title: "Microsoft Remote Connectivity Analyzer: The Troubleshooting Tool We Often Forget"
slug: "microsoft-remote-connectivity-analyzer-troubleshooting-tool"
date: 2026-12-08
tags:
- Tools and Scripts
categories: []
description: "Discover the Microsoft Remote Connectivity Analyzer, a free Microsoft troubleshooting tool for Exchange Online, Exchange Server, Microsoft Teams, Microsoft Copilot, and more."
hidden: false
---

# Microsoft Remote Connectivity Analyzer: The Troubleshooting Tool We Often Forget

There are quite a few Microsoft tools that almost every IT administrator has heard of, but somehow rarely uses. The **Microsoft Remote Connectivity Analyzer** is definitely one of them.

You probably remember using it to troubleshoot an Exchange Server issue, validate an Autodiscover configuration, or investigate why Outlook refused to connect.

But when was the last time you actually opened it?

While many administrators spend their time troubleshooting issues through the Microsoft 365 admin center, PowerShell, or various diagnostic tools, the Remote Connectivity Analyzer has quietly continued to evolve in the background.

And it can do quite a bit more than you might remember.

Today, the tool supports troubleshooting scenarios across **Exchange Online, Exchange Server, Microsoft Teams, Skype for Business Server, and Microsoft Copilot**.

Let's take another look at this somewhat forgotten Microsoft tool and see why it deserves a place in your troubleshooting toolbox.

## What is the Microsoft Remote Connectivity Analyzer?

The **Microsoft Remote Connectivity Analyzer (RCA)** is a free, web-based troubleshooting tool developed by Microsoft.

You can access it directly through:

**[https://testconnectivity.microsoft.com](https://testconnectivity.microsoft.com)**

The tool allows administrators to perform diagnostic tests against various Microsoft services without installing additional software.

Instead of manually checking DNS records, connectivity, authentication, and service configurations, you can select a specific troubleshooting scenario and let the analyzer perform the relevant checks.

Depending on the selected test, it can investigate:

- DNS configuration and name resolution
- External service connectivity
- Authentication and sign-in requirements
- SSL/TLS certificates and configuration
- Exchange Online and Exchange Server connectivity
- Microsoft Teams configuration and functionality
- Microsoft Copilot prerequisites and configuration
- Email delivery and SMTP connectivity

The analyzer performs its checks and provides a detailed report showing which tests succeeded, which failed, and where potential configuration problems exist.

This makes it particularly useful when you need to determine whether an issue is related to your configuration, external connectivity, or a specific Microsoft 365 service.

## Why is this tool still relevant?

In my opinion, one of the biggest advantages of the Remote Connectivity Analyzer is that it provides an independent perspective on your environment.

Consider a situation where a customer reports that Outlook cannot connect to Exchange Online.

You could start checking DNS records, investigating authentication, reviewing the client configuration, or collecting logs.

However, you could also open the Remote Connectivity Analyzer and run an Outlook connectivity test.

The analyzer simulates the relevant connection process and reports where the connection succeeds or fails.

This can help you narrow down the problem before spending time investigating individual components.

Another example is Microsoft Teams.

A user might be able to sign in successfully but cannot invite external users, access their calendar, or use the Teams dial pad.

Instead of checking every possible configuration manually, you can run a test specifically designed for that scenario.

The analyzer does not replace your existing troubleshooting methods, but it can help you determine where to start.

And sometimes, that is exactly what you need.

## More than just Exchange troubleshooting

For a long time, the Remote Connectivity Analyzer was primarily associated with Exchange troubleshooting.

Many administrators probably remember it as the tool for checking Autodiscover, Outlook Anywhere, or Exchange ActiveSync.

However, Microsoft has expanded its capabilities considerably.

The analyzer now includes dedicated troubleshooting categories for several Microsoft workloads.

| Microsoft service | Troubleshooting focus |
|---|---|
| Exchange Online | Outlook connectivity, DNS, mail flow, mailbox configuration, and Exchange services |
| Exchange Server | External connectivity, certificates, authentication, and mail protocols |
| Microsoft Teams | Sign-in, guest access, meetings, calling, calendar integration, and collaboration |
| Skype for Business Server | Remote connectivity and Autodiscover |
| Microsoft Copilot | Licensing, agent functionality, and connector configuration |

The interesting part is that these categories contain multiple individual tests.

For example, Microsoft Teams is not limited to checking whether a user can sign in.

You can also investigate problems involving meeting recordings, shared channels, external collaboration, Teams Rooms, and PSTN calling.

Similarly, the Microsoft Copilot category provides diagnostic capabilities for supported Copilot scenarios.

This makes the Remote Connectivity Analyzer useful for considerably more situations than traditional Exchange connectivity troubleshooting.

## How does the Remote Connectivity Analyzer work?

Using the tool is straightforward.

Open the following website:

[Microsoft Remote Connectivity Analyzer](https://testconnectivity.microsoft.com)

Select the Microsoft service you want to investigate.

For example:

- Exchange Online
- Exchange Server
- Microsoft Teams
- Skype for Business Server
- Copilot

After selecting a category, choose the specific troubleshooting test that matches your issue.

Depending on the selected test, you might need to provide information such as:

- A domain name
- An email address
- A username
- Authentication credentials
- A server hostname
- A Microsoft Teams meeting or channel URL

Some tests only require publicly available information, while others require authentication to investigate account-specific configurations.

After providing the required information and accepting the test conditions, start the diagnostic test.

The analyzer performs the relevant checks and generates a report.

### Understanding the results

One of the most useful parts of the Remote Connectivity Analyzer is its detailed diagnostic output.

Rather than simply reporting that something failed, the tool provides information about the individual checks performed.

The results generally include three possible outcomes:

| Result | Meaning |
|---|---|
| Success | The diagnostic check completed successfully |
| Warning | The check completed but identified something requiring attention |
| Failure | The check failed and requires further investigation |

You can expand the individual checks to review additional technical details.

Depending on the test, these details might include DNS responses, connectivity information, authentication failures, or configuration requirements.

This information can help identify the next troubleshooting step.

For example, if an Outlook connectivity test fails during DNS resolution, you know that investigating authentication settings probably should not be your first priority.

Instead, you can focus on the relevant DNS configuration.

**Important:** The analyzer performs many tests from Microsoft's infrastructure over the internet. A successful result does not automatically mean that connectivity from a user's local network or device is working correctly.

## Additional tools worth remembering

Besides the workload-specific diagnostics, the Remote Connectivity Analyzer website also provides access to additional troubleshooting utilities.

### Message Header Analyzer

The **Message Header Analyzer** is particularly useful when investigating email delivery problems.

Email headers contain information about the route a message followed between mail servers.

However, manually interpreting these headers can be time-consuming.

The Message Header Analyzer helps you examine this information in a more readable format.

You can use it to investigate:

- The route an email followed
- Mail server hops
- Message timestamps
- Delivery delays between servers
- Authentication information recorded in message headers

This is useful when troubleshooting delayed messages or investigating how an email was processed.

### Microsoft 365 Network Connectivity Test

The **Microsoft 365 Network Connectivity Test** focuses on network connectivity between a client location and Microsoft 365 services.

Unlike the Remote Connectivity Analyzer tests that primarily evaluate external connectivity, this tool can help investigate connectivity from a specific network location.

It can provide useful information when troubleshooting Microsoft 365 performance and network connectivity issues.

For administrators managing multiple customer locations, this can be particularly helpful when determining whether network conditions might be contributing to a reported problem.

## What can you actually troubleshoot?

Now for the interesting part.

Below is an overview of the troubleshooting scenarios available through the Microsoft Remote Connectivity Analyzer.

The available tests can change as Microsoft updates the service, but these examples provide a good overview of its capabilities.

## Exchange Online

The Exchange Online category focuses on connectivity, email delivery, DNS configuration, and mailbox-related services.

| Troubleshooting test | What can you investigate? |
|---|---|
| DNSSEC and DANE Validation | Validate DNSSEC and DANE-related configuration for email domains |
| Exchange Online Custom Domains DNS Connectivity | Check external DNS records that affect email delivery and Outlook connectivity |
| Exchange Online ActiveSync | Investigate mobile device connectivity using Exchange ActiveSync |
| Synchronization, Notification, Availability, and Automatic Replies | Test supported Exchange Web Services functionality |
| Service Account Access (Developers) | Investigate supported EWS service account mailbox access scenarios |
| Outlook Connectivity | Test external Outlook connectivity using supported Exchange connection protocols |
| Inbound SMTP Email | Verify whether external mail servers can deliver email to your domain |
| Outbound SMTP Email | Investigate outbound mail server configuration, reverse DNS, and reputation-related checks |
| POP Email | Test POP3 connectivity and authentication |
| IMAP Email | Test IMAP4 connectivity and authentication |
| Free/Busy | Investigate availability information between Exchange Online and on-premises Exchange |
| Outlook Mobile Hybrid Modern Authentication | Validate Hybrid Modern Authentication requirements for Outlook mobile |
| Mailbox Provisioning | Investigate mailbox provisioning and recipient configuration |

**Note:** Exchange Web Services (EWS) is being retired in Exchange Online. Some EWS-related tests may become unavailable as Microsoft progresses with this retirement.

## Exchange Server

For organizations still running Exchange Server on-premises or in a hybrid configuration, the analyzer remains particularly useful.

| Troubleshooting test | What can you investigate? |
|---|---|
| Exchange Server ActiveSync | Test mobile device connectivity to Exchange Server |
| Synchronization, Notification, Availability, and Automatic Replies | Investigate Exchange Web Services functionality |
| Service Account Access (Developers) | Test service account access to Exchange mailboxes |
| Outlook Connectivity | Validate external Outlook connectivity |
| Inbound SMTP Email | Test incoming email delivery from external mail servers |
| Outbound SMTP Email | Investigate outbound SMTP configuration and related DNS checks |
| POP Email | Test POP3 connectivity and authentication |
| IMAP Email | Test IMAP4 connectivity and authentication |
| Exchange Server SSL Test | Validate certificate configuration, certificate trust, and supported TLS settings |

These tests are especially useful when troubleshooting external access to an on-premises Exchange environment.

## Microsoft Teams

Microsoft Teams is probably one of the more interesting categories because it includes several troubleshooting scenarios that administrators might not immediately associate with the Remote Connectivity Analyzer.

| Troubleshooting test | What can you investigate? |
|---|---|
| Teams DNS Connectivity | Validate external DNS configuration for Teams-related services |
| Teams Sign in | Investigate user sign-in requirements and configuration |
| Teams Guest Sign in | Check whether a guest account meets Teams sign-in requirements |
| Guest Invite to Team | Investigate problems inviting external guests to a team |
| Teams Calendar Tab | Troubleshoot Teams calendar integration with Exchange |
| Teams PSTN Calling Dial Pad | Check whether a user is configured to use the Teams dial pad |
| Teams Presence Based on Calendar Events | Investigate presence synchronization with Outlook calendar events |
| Teams Exchange Integration | Validate integration between Microsoft Teams and Exchange |
| Teams Meeting Delegation | Investigate meeting scheduling on behalf of another user |
| Teams Meeting Recording | Check configuration requirements for recording Teams meetings |
| Teams Channel Meeting | Investigate channel meeting scheduling |
| Teams Voicemail | Troubleshoot voicemail availability and Exchange integration |
| Teams Android Desk Phone Sign in | Investigate sign-in requirements for Teams Android desk phones |
| Microsoft Teams Rooms Sign in | Validate sign-in requirements for Microsoft Teams Rooms accounts |
| Teams Federation and Interoperability | Investigate communication with external Teams users |
| Teams Premium Details | Check account requirements for Teams Premium capabilities |
| Teams Shared Channel Add Member | Investigate adding users to shared channels |
| Teams Internal User Search | Troubleshoot searching for users within the organization |
| Teams Meeting Add-in for Classic Outlook | Investigate requirements for the Teams meeting add-in |
| External User Meeting Join | Troubleshoot external participants joining Teams meetings |
| Team Creation Troubleshooter | Investigate why a user cannot create a new team |
| Teams Virtual Events | Check requirements for creating Teams webinars and town halls |

For example, imagine a customer reporting that external users cannot join a Teams meeting.

Instead of immediately investigating every Teams meeting policy and external access setting, you can run the **External User Meeting Join** test.

The analyzer can help identify whether the issue relates to meeting policies, identity requirements, or cross-tenant access configuration.

That can save quite a bit of investigation time.

## Skype for Business Server

Although Skype for Business Online has been retired, organizations using supported on-premises Skype for Business Server deployments can still benefit from these tests.

| Troubleshooting test | What can you investigate? |
|---|---|
| Skype for Business Server Remote Connectivity Test | Test remote connectivity to an on-premises Skype for Business Server deployment |
| Skype for Business Autodiscover Web Service Remote Connectivity Test | Validate external access to the Skype for Business Autodiscover service |

These tests can help identify external connectivity and Autodiscover configuration problems.

## Microsoft Copilot

Another interesting addition is the Microsoft Copilot troubleshooting category.

As organizations increasingly deploy Microsoft Copilot and integrate agents into their environments, administrators need ways to investigate configuration and access issues.

The Remote Connectivity Analyzer includes several tests for supported Copilot scenarios.

| Troubleshooting test | What can you investigate? |
|---|---|
| Copilot License Details | Check whether a user meets the licensing requirements for Copilot capabilities |
| Copilot Agent Functionality in Microsoft Teams | Investigate configuration and availability issues affecting Copilot agents in Teams |
| Copilot Connector Checker | Diagnose supported connector configuration and connectivity issues, including ServiceNow scenarios |

These tests are useful when a user has been assigned a license but cannot access an expected Copilot capability, or when a supported integration is not functioning as expected.

They provide another way to narrow down the issue before investigating the configuration manually.

## Additional troubleshooting utilities

Finally, the analyzer website provides tools that are not tied to a single Microsoft 365 workload.

| Tool | What can you investigate? |
|---|---|
| Message Header Analyzer | Analyze email routing, server hops, message delays, and header information |
| Microsoft 365 Network Connectivity Test | Investigate network connectivity and performance characteristics between a client location and Microsoft 365 |

These utilities are worth remembering, particularly when troubleshooting email delivery and Microsoft 365 network performance.

## Summary

The Microsoft Remote Connectivity Analyzer is one of those tools that many IT administrators already know, but probably do not use as often as they could. What started as a familiar Exchange troubleshooting utility now provides diagnostic capabilities across Exchange Online, Exchange Server, Microsoft Teams, Skype for Business Server, and Microsoft Copilot. It will not solve every issue automatically, but it can help identify where a problem occurs and give you a more focused starting point for troubleshooting. So the next time you run into a Microsoft 365 connectivity or configuration issue, consider opening **[testconnectivity.microsoft.com](https://testconnectivity.microsoft.com)** before spending too much time investigating everything manually.

Thank you for reading this post and I hope it was helpful!

{{% alert title="Sources 📖" color="info" %}}
These sources helped me by writing and research for this post;

1. https://learn.microsoft.com/en-us/connectivity-analyzer/exchange-remote-connectivity-analyzer-tool
2. https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/remote-connectivity-analyzer-tests
3. https://learn.microsoft.com/en-us/troubleshoot/microsoftteams/teams-administration/admin-self-help-diagnostics
4. https://testconnectivity.microsoft.com
{{% /alert %}}

{{< ads >}}

{{< article-footer >}}