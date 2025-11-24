const STORAGE_KEY = 'medcalc_audit_log';

export const AuditLog = {
    record: (modelId, inputs, result) => {
        try {
            const log = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
            const entry = {
                timestamp: new Date().toISOString(),
                modelId,
                inputs: JSON.stringify(inputs),
                result
            };
            log.push(entry);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(log));
        } catch (e) {
            console.error("Failed to save audit log", e);
        }
    },

    getHistory: () => {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        } catch (e) {
            return [];
        }
    },

    downloadCsv: () => {
        const history = AuditLog.getHistory();
        if (history.length === 0) {
            alert("No history to export.");
            return;
        }

        const headers = ["Timestamp", "Model ID", "Result", "Inputs"];
        const rows = history.map(entry => [
            entry.timestamp,
            entry.modelId,
            entry.result,
            entry.inputs.replace(/"/g, '""') // Escape quotes in CSV
        ]);

        const csvContent = [
            headers.join(","),
            ...rows.map(row => row.map(cell => `"${cell}"`).join(","))
        ].join("\n");

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", `audit_log_${new Date().toISOString().slice(0, 10)}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
};
