---
id: 547
title: 'Unsupported VMware Integrated OpenStack (VIO) Configuration'
date: '2015-07-15T09:00:54-07:00'
author: 'eyounis'
layout: post
guid: 'http://emadyounis.com/?p=547'
permalink: /unsupported-vmware-integrated-openstack-vio-configuration/
image:
  path: assets/img/2015/07/VIO-Unsupported-Config1.jpg
  alt: "VIO Unsupported Config1"
categories:
    - Cloud Automation
tags:
    - OpenStack
    - VIO
    - Ravello
---

![](/assets/img/2015/07/VIO-Unsupported-Config1.jpg)

In a perfect datacenter environment, we would all have an additional area for Dev/Test. This is not always the case and we don’t always have the resources readily available to us. Most of us get creative using what old equipment we have. Some carve out a section in their infrastructure, while others leverage the cloud. Currently I’ve been using **[Ravello](http://www.ravellosystems.com/)** as my Dev/Test area of my lab for VIO. A VIO production-ready deployment requires a significant amount of resources. These same resources may not be instantly available in some environments. The current deployment architecture of VIO requires 15 VMs with a total of 56CPUs and 192GB RAM; details can be found **[here](http://pubs.vmware.com/integrated-openstack-1/topic/com.vmware.ICbase/PDF/integrated-openstack-101-getting-started-guide.pdf)**. This doesn’t take into account if you’re using NSX. However, there are a few ways you can be conservative with VIO resources. Let me state up front: the following setup is not supported by VMware for production.

![](/assets/img/2015/07/CAUTION.jpeg)

**Changing VIO Configuration Settings**

Open the VIO management-server console or use SSH. In the example below I’ll be using SSH to make configuration changes.

![](/assets/img/2015/07/VIO-MGMT.jpg)

Login using the viouser account.

![](/assets/img/2015/07/VIO-User.jpg)

The file that needs to be modified is **omjs.properties,** located in **/opt/vmware/vio/etc**.

![](/assets/img/2015/07/omjs.properties-location.jpg)

> Important: Create a backup of the **omjs.properties** file prior to making any changes.
{: .prompt-info }

**“cp omjs.properties bak-omjs.properties”**

![](/assets/img/2015/07/Backup-of-OMJS-File.jpg)

Edit **omjs.properties,** in this example I’m using the VI editor.

![](/assets/img/2015/07/VI-omjs.properties.jpg)

Here is the initial **omjs.properties**.

![](/assets/img/2015/07/OMJS-VI.jpg)

The changes made were to the CPU, Memory, and vSphere settings section.

![](/assets/img/2015/07/Changes-OMJS-File.jpg)

> Note: When doing the math only the first 8 entries count for CPU and Memory. The **oms.vmsize.cpu.smoke** and **oms.vmsize.memory.smoke** are currently not used. They could be place holders for future use.
{: .prompt-info }

Save the changes and restart the management-server.

> Important: The omjs.properties settings will be reverted to its original state when applying a VIO update.
{: .prompt-info }

Using Ravello for my VIO lab (**[part 1](/ravello-lab-setup-for-vmware-integrated-openstack-vio-part-1/)** and **[part 2](/ravello-lab-setup-for-vmware-integrated-openstack-vio-part-2/)**), I’ve been able to manage with this setup. **Keep in mind the above configuration is not supported by VMware**. This should only be for Dev/Test deployments with limited resources. If resources are available, I would recommend staying with the default setup. Another alternative is shutting down some of the highly available VIO VMs, this solution is also not supported in production. To save on resources use this alternative method in conjunction with editing the omjs.properties. There you have it: two ways to save on resources.
