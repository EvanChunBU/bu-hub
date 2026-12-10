import { useState, useEffect, useRef } from 'react'
import './App.css'
import Shortcut from './Shortcut'
import { shortcuts as defaultShortcuts } from './shortcutData'

type ShortcutItem = {
  name: string;
  url: string;
};

const STORAGE_KEY = "bu-hub-shortcuts";

function normalizeUrl(value: string) {
  const raw = value.trim();

  if (!raw) throw new Error("Enter a URL.");

  const url = /^[a-z][a-z0-9+.-]*:/i.test(raw)
    ? raw
    : `https://${raw}`;

  const parsed = new URL(url);

  if (!["http:", "https:", "vscode:"].includes(parsed.protocol)) {
    throw new Error("Unsupported URL protocol.");
  }

  return url;
}

function validateShortcuts(data: unknown): ShortcutItem[] {
  if (!Array.isArray(data)) {
    throw new Error("Invalid shortcut file.");
  }

  return data.map(item => {
    if (
      !item ||
      typeof item.name !== "string" ||
      typeof item.url !== "string" ||
      !item.name.trim()
    ) {
      throw new Error("Invalid shortcut.");
    }

    return {
      name: item.name.trim(),
      url: normalizeUrl(item.url)
    };
  });
}

function App() {
  const [shortcuts, setShortcuts] = useState<ShortcutItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved
        ? validateShortcuts(JSON.parse(saved))
        : defaultShortcuts;
    } catch {
      return defaultShortcuts;
    }
  });

  const [customizing, setCustomizing] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(shortcuts));
    } catch {
      alert("Unable to save shortcuts to browser storage.");
    }
  }, [shortcuts]);

  function closeForm() {
    setShowForm(false);
    setName("");
    setUrl("");
    setEditIndex(null);
  }

  function openAddForm() {
    setName("");
    setUrl("");
    setEditIndex(null);
    setShowForm(true);
  }

  function editShortcut(index: number) {
    setName(shortcuts[index].name);
    setUrl(shortcuts[index].url);
    setEditIndex(index);
    setShowForm(true);
  }

  function saveShortcut() {
    if (!name.trim() || !url.trim()) {
      alert("Please enter a name and URL.");
      return;
    }

    try {
      const item = {
        name: name.trim(),
        url: normalizeUrl(url)
      };

      if (editIndex !== null) {
        setShortcuts(previous =>
          previous.map((shortcut, index) =>
            index === editIndex ? item : shortcut
          )
        );
      } else {
        setShortcuts(previous => [...previous, item]);
      }

      closeForm();
    } catch {
      alert("Please enter a valid website URL.");
    }
  }

  function deleteShortcut(index: number) {
    if (!confirm(`Delete ${shortcuts[index].name}?`)) return;

    setShortcuts(previous =>
      previous.filter((_, i) => i !== index)
    );

    closeForm();
  }

  function resetShortcuts() {
    if (confirm("Reset all shortcuts to their defaults?")) {
      setShortcuts([...defaultShortcuts]);
      closeForm();
    }
  }

  function exportShortcuts() {
    const blob = new Blob(
      [JSON.stringify(shortcuts, null, 2)],
      { type: "application/json" }
    );

    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = downloadUrl;
    link.download = "bu-hub-shortcuts.json";
    link.click();

    setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  }

  async function importShortcuts(file: File) {
    try {
      const content = await file.text();
      const imported = validateShortcuts(JSON.parse(content));

      if (confirm("Replace your current shortcuts with the imported shortcuts?")) {
        setShortcuts(imported);
        closeForm();
      }
    } catch {
      alert("Invalid shortcut configuration file.");
    }
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>BU Hub</h1>
          <p>All your BU resources in one place.</p>
        </div>

        <button
          className="control-button"
          onClick={() => {
            setCustomizing(!customizing);
            closeForm();
          }}
        >
          {customizing ? "✓ Done" : "⚙ Customize"}
        </button>
      </div>

      {customizing && (
        <div className="customize-toolbar">
          <button className="control-button" onClick={openAddForm}>
            + Add Shortcut
          </button>

          <button
            className="control-button"
            onClick={() => fileInput.current?.click()}
          >
            Import
          </button>

          <button className="control-button" onClick={exportShortcuts}>
            Export
          </button>

          <button className="control-button" onClick={resetShortcuts}>
            Reset Defaults
          </button>

          <input
            ref={fileInput}
            type="file"
            accept=".json,application/json"
            hidden
            onChange={event => {
              const file = event.target.files?.[0];

              if (file) void importShortcuts(file);

              event.target.value = "";
            }}
          />
        </div>
      )}

      <div className="shortcut-grid">
        {shortcuts.map((shortcut, index) => (
          <div className="shortcut-wrapper" key={index}>
            <Shortcut
              name={shortcut.name}
              url={shortcut.url}
            />

            {customizing && (
              <div className="shortcut-actions">
                <button
                  className="action-button"
                  title="Edit shortcut"
                  onClick={() => editShortcut(index)}
                >
                  ✎
                </button>

                <button
                  className="action-button delete-button"
                  title="Delete shortcut"
                  onClick={() => deleteShortcut(index)}
                >
                  ×
                </button>
              </div>
            )}
          </div>
        ))}

        {customizing && (
          <button className="add-shortcut" onClick={openAddForm}>
            + Add Shortcut
          </button>
        )}
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={closeForm}>
          <form
            className="shortcut-modal"
            onClick={event => event.stopPropagation()}
            onSubmit={event => {
              event.preventDefault();
              saveShortcut();
            }}
          >
            <h2>
              {editIndex !== null ? "Edit Shortcut" : "Add Shortcut"}
            </h2>

            <label>Shortcut Name</label>
            <input
              value={name}
              onChange={event => setName(event.target.value)}
              placeholder="e.g. YouTube"
              autoFocus
              required
            />

            <label>Website URL</label>
            <input
              value={url}
              onChange={event => setUrl(event.target.value)}
              placeholder="https://youtube.com"
              required
            />

            <div className="modal-actions">
              <button
                type="button"
                className="control-button"
                onClick={closeForm}
              >
                Cancel
              </button>

              <button type="submit" className="save-button">
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;