
const REFRESH_INTERVAL = 3000;

const elements = {
    hostname: document.getElementById("hostname"),
    cpuUsage: document.getElementById("cpu-usage"),
    cpuBar: document.getElementById("cpu-bar"),
    cpuCores: document.getElementById("cpu-cores"),
    memoryUsage: document.getElementById("memory-usage"),
    memoryBar: document.getElementById("memory-bar"),
    memoryDetails: document.getElementById("memory-details"),
    diskUsage: document.getElementById("disk-usage"),
    diskBar: document.getElementById("disk-bar"),
    diskDetails: document.getElementById("disk-details"),
    uptime: document.getElementById("uptime"),
    healthStatus: document.getElementById("health-status"),
    healthLabel: document.getElementById("health-label"),
    statusDot: document.getElementById("status-dot"),
    healthDot: document.getElementById("health-dot"),
    lastUpdated: document.getElementById("last-updated"),
};

function formatBytes(bytes) {
    const units = ["B", "KB", "MB", "GB", "TB"];
    let value = bytes;
    let unitIndex = 0;

    while (value >= 1024 && unitIndex < units.length - 1) {
        value /= 1024;
        unitIndex++;
    }

    return `${value.toFixed(2)} ${units[unitIndex]}`;
}

function formatUptime(seconds) {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    return `${days}d ${hours}h ${minutes}m ${remainingSeconds}s`;
}

function updateProgressBar(element, percentage) {
    const value = Math.max(0, Math.min(100, percentage));
    element.style.width = `${value}%`;
}

function setHealth(isHealthy) {
    const status = isHealthy ? "online" : "offline";
    const label = isHealthy ? "Operational" : "Unavailable";

    elements.statusDot.className = `status-dot ${status}`;
    elements.healthDot.className = `status-dot ${status}`;
    elements.healthStatus.textContent = label;
    elements.healthLabel.textContent = label;
}

async function fetchHealth() {
    const response = await fetch("/api/health");

    if (!response.ok) {
        throw new Error("Health check failed");
    }

    const data = await response.json();

    if (data.status !== "healthy") {
        throw new Error("Application is unhealthy");
    }
}

async function fetchMetrics() {
    const response = await fetch("/api/metrics");

    if (!response.ok) {
        throw new Error("Metrics request failed");
    }

    return response.json();
}

async function updateDashboard() {
    try {
        const [_, metrics] = await Promise.all([
            fetchHealth(),
            fetchMetrics(),
        ]);

        elements.hostname.textContent = metrics.hostname;

        elements.cpuUsage.textContent =
            metrics.cpu.usage_percent.toFixed(1);

        elements.cpuCores.textContent =
            `Logical cores: ${metrics.cpu.logical_cores}`;

        updateProgressBar(
            elements.cpuBar,
            metrics.cpu.usage_percent
        );

        elements.memoryUsage.textContent =
            metrics.memory.usage_percent.toFixed(1);

        elements.memoryDetails.textContent =
            `${formatBytes(metrics.memory.used_bytes)} / ${formatBytes(metrics.memory.total_bytes)}`;

        updateProgressBar(
            elements.memoryBar,
            metrics.memory.usage_percent
        );

        elements.diskUsage.textContent =
            metrics.disk.usage_percent.toFixed(1);

        elements.diskDetails.textContent =
            `${formatBytes(metrics.disk.used_bytes)} / ${formatBytes(metrics.disk.total_bytes)}`;

        updateProgressBar(
            elements.diskBar,
            metrics.disk.usage_percent
        );

        elements.uptime.textContent =
            formatUptime(metrics.uptime_seconds);

        setHealth(true);

        elements.lastUpdated.textContent =
            `Last updated: ${new Date().toLocaleTimeString()}`;

    } catch (error) {
        console.error("Dashboard update failed:", error);
        setHealth(false);
        elements.lastUpdated.textContent =
            "Unable to retrieve current metrics";
    }
}

updateDashboard();
setInterval(updateDashboard, REFRESH_INTERVAL);
