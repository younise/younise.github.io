---
id: 301
title: 'Upgrading vRealize Automation 6.1 (formerly vCAC) to 6.2'
date: '2015-01-20T10:03:12-08:00'
author: 'eyounis'
layout: post
guid: 'http://emadyounis.com/?p=301'
permalink: /upgrading-vrealize-automation-6-1-formally-vcac-to-6-2/
image:
  path: assets/img/2015/01/vRealize1.jpg
  alt: "vRealize1"
categories:
    - Cloud Automation
tags:
    - vRealize Automation
    - Upgrade
---

In a previous post, we created a [Windows Server repository ](/windows-repository-for-appliance-updates/)for updates. This repository will serve to upgrade both the Identity Appliance and vRA Appliance(s). Before upgrading we need to ensure backups are in place. I know I’m preaching to the choir, but still need to stress the importance. We are not short of ways to backup the environment using VM snapshots (temporarily) and vSphere data protection to name a few. For SQL using a maintenance plan is also an option. The success of the upgrade relies on following the correct order. The steps below follow a simple deployment model but I will try to add areas where a distributed model differs.

**Upgrade Steps**

1. Backup Identity Appliance, vRA Appliance(s), IaaS database, and IaaS server(s).
2. Stop vRA Appliance(s) Services.
3. Stop IaaS Server(s) services.
4. Identity Appliance Upgrade.
5. vRA Appliance Upgrade.
6. IaaS Database Upgrade.
7. IaaS Upgrade.

**Prerequisites**

1. Log in the vRA Appliance(s) via SSH or VM console and disable the vco-service running the following commands: **service vco-server stop** & **chkconfig vco-server off**.
2. The following services also need to be stopped on all vRA Appliances: 
    - service vcac-server stop
    - service apache2 stop
    - service rabbitmq-server stop
3. Check the services have been stopped use the status command, ex: service vco-server status.
4. Shutdown the following services on the IaaS server ( make sure services are stopped on all servers in a distributed model): 
    - All VMware vCloud Automation Center agents
    - All VMware DEM workers
    - VMware DEM orchestrator
    - VMware vCloud Automation Cneter Manager Service

> Note: Do not reboot any of the servers or start the services until the upgrade process is complete.
{: .prompt-info }

**Appliance(s) Upgrade**

Update the Identity appliance followed by the vRA Appliance. The upgrade procedure is similar for both appliances.

1. Log in the appliance(s). 
    - Identity Appliance: **https://Identity Appliance FQDN:5480**.
    - vRA Appliance: **https://vRA Appliance FQDN:5480**.
2. Select the Update tab, then click settings.
3. Ensure to select a repository type, in this case I’m using a specified repository.

    ![](/assets/img/2015/01/appliance-1.jpg)

4. Save settings and click status.
5. Click Check Updates and then Install Updates. Wait patiently until updates are applied.

    ![](/assets/img/2015/01/appliance-2.jpg)

    ![](/assets/img/2015/01/appliance-3.jpg)

**IaaS Upgrade**

1. Navigate to **https://vRA Appliance FQDN:5480/i or installer**.
2. Download the database upgrade scripts.

    ![](/assets/img/2015/01/IaaS-Upgrade-1.jpg)

3. Extract the DBUpgrade.zip.
4. Open a command prompt with Administrator privileges and navigate to the DBUgrade directory.
5. Run the DBUpgrade.exe command using the switches below: 
    - **-S** SQL instance, port if needed
    - **-d** DBname
    - **-E** Windows Authentication or **-U** SQL login
    - **-l** upgrade log – default is DBUpgrade directory
    
    ![](/assets/img/2015/01/IaaS-Upgrade-2.jpg)

    > Note: VMware’s documentation states to run this command only once, make sure a DB backup is taken prior to upgrade.
    {: .prompt-info }

6. Download the IaaS installer from the vRA Appliance (step 1) and don’t change the file name.
7. Run the installer with Administrator privileges.
8. Click Next on the Welcome to the vCloud Automation Center Configuration screen.

    ![](/assets/img/2015/01/IaaS-Upgrade-3.jpg)

9. Accept the EULA, click Next.
10. Enter the vRA Appliance root account and password, check Accept Certificate and click Next.

    ![](/assets/img/2015/01/IaaS-Upgrade-4.jpg)

11. Select Upgrade and click Next.

    ![](/assets/img/2015/01/IaaS-Upgrade-5.jpg)

12. Select the components to upgrade (my setup has all components on the same server). Verify service account information and add database information. Click Next.

    ![](/assets/img/2015/01/IaaS-Upgrade-6.jpg)

    > Note: In a distributed model the following upgrade order must be used:
    {: .prompt-info }

    - Websites
    - Manager Services
    - DEM orchestrator and workers
    - Agents
13. Confirm all components are listed and click Upgrade.

    ![](/assets/img/2015/01/IaaS-Upgrade-7.jpg)

14. Once the upgrade is complete click Next.

    ![](/assets/img/2015/01/IaaS-Upgrade-8.jpg)

15. vRA upgrade is now complete, click Finish.

    ![](/assets/img/2015/01/IaaS-Upgrade-9.jpg)

16. Verify all required services are started on vRA Appliance(s) and IaaS Server(s).

    ![](/assets/img/2015/01/IaaS-Upgrade-10.jpg)

    ![](/assets/img/2015/01/IaaS-Upgrade-11.jpg)

**vRA Branding**

While this step is optional, it allows the product to display the new branding that marketing has bestowed upon us.

1. Log in the vRA Appliance **https://vRA Appliance FQDN:5480**.
2. Select the Setting tab and click the SSO tab.
3. Enter SSO setting and check Apply Branding then save settings.

    ![](/assets/img/2015/01/Rebranding-1.jpg)

    ![](/assets/img/2015/01/Rebranding-2.jpg)

There you have it from start to finish, the upgrade process is really not that difficult once all the steps are followed in order. You can now delete those temporary snapshots 🙂
