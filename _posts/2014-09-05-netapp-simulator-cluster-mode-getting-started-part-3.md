---
id: 81
title: 'NetApp Simulator Cluster Mode Getting Started Part 3'
date: '2014-09-05T12:00:38-07:00'
author: 'eyounis'
layout: post
guid: 'http://emadyounis.com/?p=81'
permalink: /netapp-simulator-cluster-mode-getting-started-part-3/
categories:
    - Storage
tags:
    - NetApp
    - Home Lab
image:
  path: assets/img/2014/09/NetApp-Feature-Part3.png
  alt: "NetApp Simulator Cluster Mode Getting Started Part 3"
---

**Preparing the DataONTAP 2nd Simulator Node** 

1. Upload the 2nd node simulator files to an existing or create a new datastore.
2. Register the simulator VM (right click .vmx file and register VM).
3. Right click and select edit setting.
4. Under the Virtual Hardware tab, add a new Serial Port device and click add.

   ![NetApp-P3-1](/assets/img/2014/09/NetApp-P3-1.jpg)

5. Change the Serial Port output to “Use named pipe.”
6. Enter the pipe name using the following syntax: **\\\\. \\pipe\\”name of simulator folder on datastore”-cons** and click OK.

    ![NetApp-P3-2](/assets/img/2014/09/NetApp-P3-2.jpg)

7. Add a second Serial Port and change the output to “Use named pipe.”
8. Use the same syntax as above for the pipe name, except change the -cons to **-gdb** and click OK.

    ![NetApp-P3-3](/assets/img/2014/09/NetApp-P3-3.jpg)

**Booting the DataONTAP Simulator 2nd Node**

> Note: The system ID is hardcoded on the DataONTOP simulator image. Each node requires a unique system ID to be permitted into the cluster.
{: .prompt-info }

1. Open the simulator vSphere client console, press the space bar when the “Hit \[Enter\] to boot immediately, or any other key for command prompt.” is displayed.

    ![NetApp-P3-4](/assets/img/2014/09/NetApp-P3-4.jpg)

2. At the VLOADER&gt;prompt change the Serial Number and System ID for this node.

   ![NetApp-P3-5](/assets/img/2014/09/NetApp-P3-5.jpg)

3. Verify the information was saved correctly by using the following commands:  
    **VLOADER&gt; printenv SYS\_SERIAL\_NUM VLOADER&gt; printenv bootarg.nvram.sysid**

    ![NetApp-P3-6](/assets/img/2014/09/NetApp-P3-6.jpg)

4. Enter the boot command which begins the process that changes the serial number and system id.

    ![NetApp-P3-7](/assets/img/2014/09/NetApp-P3-7.jpg)

5. Follow the same steps in the [previous post](/netapp-simulator-cluster-mode-getting-started-part-2/) for **Booting the DataONTAP Simulator 1st Node.**

**Joining the Cluster**

1. At the “Welcome to the cluster setup wizard” screen you will be prompted to create or join a cluster. Since this is the second node in the cluster type **join** and press enter.

    ![NetApp-P3-8](/assets/img/2014/09/NetApp-P3-8.jpg)

2. When creating the cluster interfaces (e0a & e0b) you have the option of keeping the system defaults or changing the network defaults during the cluster configuration.

   ![NetApp-P3-9](/assets/img/2014/09/NetApp-P3-9.jpg)

3. Enter the name of the cluster you would like to join, in this example it is “cluster1” which was recognized by default.

    ![NetApp-P3-10](/assets/img/2014/09/NetApp-P3-10.jpg)

4. The 2nd node starts the joining cluster process.

    ![NetApp-P3-11](/assets/img/2014/09/NetApp-P3-11.jpg)

5. Enter the required network information for the cluster management and node interfaces.
6. The cluster setup is complete.

    ![NetApp-P3-12](/assets/img/2014/09/NetApp-P3-12.jpg)

7. To validate your two node cluster setup, log in and run “cluster show.”

   ![NetApp-P3-13](/assets/img/2014/09/NetApp-P3-13.jpg)

**Assigning Storage**

1. To add storage to a node use the following command: **Storage disk assign -all true -node “name.”**

    ![NetApp-P3-14](/assets/img/2014/09/NetApp-P3-14.jpg)

2. To display disk information use the following command: **Storage disk show**.
