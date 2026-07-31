import { useState } from "react";
import { Modal } from "./components/Modal";
import { Tabs } from "./components/Tabs";
import { Disclosure } from "./components/Disclosure";
import "./styles.css";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="app">
      <h1>Accessible component fundamentals</h1>

      <section>
        <h2>Modal Dialog</h2>
        <button type="button" onClick={() => setIsModalOpen(true)}>
          Open dialog
        </button>
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          titleId="demo-modal-title"
          title="Confirm action"
        >
          <p>This dialog traps focus and closes on Escape or overlay click.</p>
          <div className="modal-actions">
            <button type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </button>
            <button type="button" onClick={() => setIsModalOpen(false)}>
              Confirm
            </button>
          </div>
        </Modal>
      </section>

      <section>
        <h2>Tabs</h2>
        <Tabs
          items={[
            { id: "profile", label: "Profile", panel: <p>Profile panel content.</p> },
            { id: "settings", label: "Settings", panel: <p>Settings panel content.</p> },
            { id: "billing", label: "Billing", panel: <p>Billing panel content.</p> },
          ]}
        />
      </section>

      <section>
        <h2>Disclosure</h2>
        <Disclosure summary="What is a disclosure widget?">
          <p>
            A disclosure widget is a button that reveals or hides a section of
            content, commonly used for FAQs and accordions.
          </p>
        </Disclosure>
        <Disclosure summary="How is keyboard support handled?">
          <p>
            Because the trigger is a native <code>&lt;button&gt;</code>, Enter
            and Space already toggle it without extra key handling.
          </p>
        </Disclosure>
      </section>
    </main>
  );
}
