(() => {
  "use strict";

  const CASE_STUDIES = {
    "cs-01": {
      code: "CS-01 · MICROSOFT 365 & IDENTITY",
      title: "Microsoft 365 & Exchange Online Migration + Entra ID Hardening",
      challenge:
        "Legacy mail infrastructure lacked unified identity governance, exposed legacy SMTP/IMAP endpoints, and required seamless transition of 167 active and shared mailboxes without business interruption.",
      actions: [
        "Audited AD DS UPN suffixes, proxyAddresses, mailbox sizes, and distribution lists prior to synchronization.",
        "Staged and migrated 167 mailboxes into Exchange Online using phased cutover batches and DNS TTL reductions.",
        "Configured SPF, DKIM, and DMARC records to protect domain reputation and verify clean mail routing.",
        "Rolled out Microsoft Entra ID MFA and Conditional Access policies blocking legacy authentication protocols."
      ],
      outcomes: [
        "167 mailboxes migrated with zero data loss and minimal cutover disruption.",
        "100% MFA and Conditional Access enforcement across user accounts.",
        "Centralized sign-in auditing and standardized Exchange Online licensing."
      ],
      stack: ["Exchange Online", "Microsoft Entra ID", "Conditional Access", "MFA", "SPF/DKIM/DMARC"]
    },
    "cs-02": {
      code: "CS-02 · MULTI-SITE SLA OPERATIONS",
      title: "Multi-Site Infrastructure Operations & Tier-2/3 SLA Support",
      challenge:
        "Four geographically distributed sites and 385 users relied on consistent uptime across endpoints, local servers, WAN links, and cloud productivity tools under strict SLA expectations.",
      actions: [
        "Owned Tier-2/3 infrastructure incident triage and escalation across 4 operational sites (~75 incidents/month).",
        "Standardized ticketing workflows, priority matrices, and root-cause tracking inside Jira and Atera.",
        "Maintained proactive endpoint health checks, patch cycles, and remote monitoring agents across user fleets.",
        "Authored repeatable troubleshooting SOPs to reduce repeat tickets and speed up first-contact resolution."
      ],
      outcomes: [
        "Consistent SLA adherence across 385 users and 4 sites.",
        "Reduced recurring infrastructure incidents through documented SOPs and proactive RMM alerting.",
        "Clear visibility into ticket trends, MTTR, and capacity bottlenecks."
      ],
      stack: ["Jira Service Management", "Atera RMM", "Windows 10/11", "M365", "SLA Governance"]
    },
    "cs-03": {
      code: "CS-03 · NETWORK SECURITY & VPN",
      title: "Multi-Vendor Firewall & Site-to-Site IPsec VPN Deployments",
      challenge:
        "Heterogeneous branch environments required secure inter-site connectivity, segmented internal traffic, and hardened remote access across multiple firewall vendors.",
      actions: [
        "Configured and maintained FortiGate, Sophos, SonicWall, and Cyberoam next-generation firewalls.",
        "Built redundant IPsec site-to-site VPN tunnels (IKEv2/AES-256) with clean NAT exemption and routing policies.",
        "Implemented VLAN segmentation separating corporate workstations, servers, VoIP, guest Wi-Fi, and management interfaces.",
        "Enforced SSL VPN with MFA and least-privilege firewall rulebases audited regularly."
      ],
      outcomes: [
        "Resilient encrypted connectivity linking HQ and branch offices.",
        "Reduced lateral-movement surface via strict inter-VLAN firewall policies.",
        "Rapid tunnel failover and streamlined branch firewall diagnostics."
      ],
      stack: ["FortiGate", "Sophos", "SonicWall", "Cyberoam", "IPsec VPN", "VLANs"]
    },
    "cs-04": {
      code: "CS-04 · WINDOWS & VIRTUALIZATION",
      title: "Windows Server, Active Directory, GPO & VMware Administration",
      challenge:
        "Core identity, file services, DNS/DHCP, and business applications required stable virtualization and consistent endpoint security baselines across sites.",
      actions: [
        "Administered multi-site Active Directory Domain Services (AD DS), replication health, and DNS/DHCP scopes.",
        "Designed and maintained Group Policy Objects (GPOs) for security hardening, drive/printer mapping, and patching.",
        "Managed VMware ESXi hosts, datastore capacity, VM snapshots, resource allocation, and guest OS patching.",
        "Standardized Windows Server lifecycle maintenance, event log monitoring, and service high availability."
      ],
      outcomes: [
        "Healthy AD replication and predictable endpoint configuration via clean GPO hierarchy.",
        "Optimized VMware host utilization with reliable virtualized workload isolation.",
        "Repeatable server provisioning and maintenance checklists."
      ],
      stack: ["Windows Server", "Active Directory", "GPO", "DNS/DHCP", "VMware ESXi"]
    },
    "cs-05": {
      code: "CS-05 · BACKUP & DISASTER RECOVERY",
      title: "Backup, Off-Site Replication & Verified Restore Testing",
      challenge:
        "Business continuity required not only automated backups, but provable recovery point and recovery time objectives across mixed Veeam, Acronis, and Veritas environments.",
      actions: [
        "Structured 3-2-1 backup schedules covering critical VMs, file servers, databases, and endpoints.",
        "Configured off-site backup replication and alert notifications for failed or delayed backup jobs.",
        "Executed scheduled restore verification drills (file-level and isolated VM boot) across Veeam, Acronis, and Veritas.",
        "Documented step-by-step recovery runbooks with validated RTO benchmarks."
      ],
      outcomes: [
        "Verified recoverability rather than relying on unvalidated green job logs.",
        "Protected critical business data against hardware failure and accidental deletion.",
        "Audit-ready backup and restore verification documentation."
      ],
      stack: ["Veeam", "Acronis", "Veritas", "Off-Site Replication", "DR Drills"]
    },
    "cs-06": {
      code: "CS-06 · ROLLOUTS & ASSET GOVERNANCE",
      title: "Multi-Site Hardware Rollouts, Server Upgrades & License Governance",
      challenge:
        "Aging server hardware, branch expansions, and distributed user equipment created operational risk and untracked software spend without structured lifecycle control.",
      actions: [
        "Planned and executed weekend server upgrades, switch/AP installations, and multi-site workstation rollouts.",
        "Maintained an accurate hardware inventory and software/M365 license ledger tied to onboarding and offboarding.",
        "Diagnosed L1/L2 hardware, cabling, switching, and endpoint connectivity faults across branch locations.",
        "Coordinated ISP circuits, hardware RMAs, and third-party vendor escalations."
      ],
      outcomes: [
        "Zero unscheduled business-hours downtime during major server and network refreshes.",
        "Eliminated orphaned software licenses and improved audit accuracy.",
        "Standardized hardware deployment kits across all branch offices."
      ],
      stack: ["Server Upgrades", "Multi-Site Rollouts", "Asset Tracking", "License Audit", "Hardware Triage"]
    }
  };

  // Mobile navigation toggle
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Case study domain filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const caseCards = document.querySelectorAll(".case-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");

      caseCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const visible = filter === "all" || category === filter;
        card.hidden = !visible;
      });
    });
  });

  // Documentation & Lab tabs
  const docTabs = document.querySelectorAll(".doc-tab");
  const docPanels = document.querySelectorAll(".doc-panel");

  docTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = tab.getAttribute("data-panel");

      docTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      docPanels.forEach((panel) => {
        const match = panel.id === targetId;
        panel.classList.toggle("is-active", match);
        panel.hidden = !match;
      });
    });
  });

  // Case Study Modal
  const modal = document.getElementById("case-modal");
  const modalCode = document.getElementById("modal-code");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");
  let lastTrigger = null;

  function renderList(items) {
    const ul = document.createElement("ul");
    items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      ul.appendChild(li);
    });
    return ul;
  }

  function openCaseModal(caseId, triggerBtn) {
    const data = CASE_STUDIES[caseId];
    if (!data || !modal) return;

    lastTrigger = triggerBtn || null;
    modalCode.textContent = data.code;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = "";

    const challengeHead = document.createElement("h4");
    challengeHead.textContent = "Context & Challenge";
    const challengeP = document.createElement("p");
    challengeP.textContent = data.challenge;

    const actionsHead = document.createElement("h4");
    actionsHead.textContent = "Engineering & Execution";
    const actionsList = renderList(data.actions);

    const outcomesHead = document.createElement("h4");
    outcomesHead.textContent = "Operational Outcomes";
    const outcomesList = renderList(data.outcomes);

    const tagsWrap = document.createElement("div");
    tagsWrap.className = "modal-tags";
    data.stack.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "badge-mono";
      span.textContent = tag;
      tagsWrap.appendChild(span);
    });

    modalBody.append(
      challengeHead,
      challengeP,
      actionsHead,
      actionsList,
      outcomesHead,
      outcomesList,
      tagsWrap
    );

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeCaseModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger) {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll(".case-expand-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openCaseModal(btn.getAttribute("data-case"), btn);
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeCaseModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeCaseModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCaseModal();
  });

  // Copy email helper
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        const orig = btn.textContent;
        btn.textContent = "Copied";
        setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      } catch {
        btn.textContent = "Select & Copy";
      }
    });
  });

  // Current year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
