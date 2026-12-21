import React, { useEffect, useRef } from 'react';
import { FiArrowUpRight, FiX } from 'react-icons/fi';

export default function ProjectModal({ project, onClose }) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        const trigger = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        dialog.showModal();
        document.body.style.overflow = 'hidden';

        return () => {
            dialog.close();
            document.body.style.overflow = previousOverflow;
            if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
        };
    }, []);

    const closeFromBackdrop = (event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose();
    };

    const keepKeyboardFocus = (event) => {
        if (event.key !== 'Tab') return;
        const controls = Array.from(event.currentTarget.querySelectorAll('a[href], button:not([disabled]), [tabindex="0"]'))
            .filter((element) => element.getClientRects().length > 0);
        const first = controls[0];
        const last = controls.at(-1);
        if (!first) return;
        // Keep the cycle inside the dialog even when Close is its only control.
        if (event.shiftKey && (document.activeElement === first || document.activeElement === event.currentTarget)) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === event.currentTarget)) {
            event.preventDefault();
            first.focus();
        }
    };

    const details = project.details || {};

    return (
        <dialog
            ref={dialogRef}
            className="project-dialog"
            aria-labelledby="project-dialog-title"
            aria-describedby="project-dialog-description"
            onClick={closeFromBackdrop}
            onKeyDown={keepKeyboardFocus}
            onCancel={(event) => { event.preventDefault(); onClose(); }}
        >
            <div className="project-dialog-inner">
                <header className="project-dialog-header">
                    <div>
                        <p className="eyebrow">{project.category} / PROJECT DETAILS</p>
                        <h2 id="project-dialog-title">{project.title}</h2>
                        <p id="project-dialog-description">{project.description}</p>
                    </div>
                    <button type="button" className="icon-button" aria-label="Close project details" onClick={onClose} autoFocus><FiX aria-hidden="true" /></button>
                </header>

                <div className="project-dialog-body">
                    <section className="project-detail-section">
                        <h3>Project context</h3>
                        <p>{details.whatItDoes || project.description}</p>
                    </section>

                    <section className="project-detail-section">
                        <h3>The problem</h3>
                        <p>{details.problem}</p>
                    </section>

                    <section className="project-detail-section">
                        <h3>My contribution</h3>
                        <ul className="detail-list">{details.contributions.map((item) => <li key={item}>{item}</li>)}</ul>
                    </section>

                    <section className="project-detail-section project-result">
                        <h3>Result</h3>
                        <p>{details.result}</p>
                    </section>

                    {details.supportedDocuments?.length > 0 && <section className="project-detail-section">
                        <h3>Supported documents</h3>
                        <ul className="detail-documents">{details.supportedDocuments.map((document) => <li key={document}>{document}</li>)}</ul>
                    </section>}

                    {details.modes?.length > 0 && <section className="project-detail-section">
                        <h3>Integration modes</h3>
                        {details.modes.map((mode) => <div className="detail-mode" key={mode.title}>
                            <h4>{mode.title}</h4>
                            <ol className="detail-steps">{mode.steps.map((step) => <li key={step}>{step}</li>)}</ol>
                        </div>)}
                    </section>}

                    {details.howItWorks?.length > 0 && <section className="project-detail-section">
                        <h3>How it works</h3>
                        <ol className="detail-steps">{details.howItWorks.map((step) => <li key={step}>{step}</li>)}</ol>
                    </section>}

                    {details.keyFeatures?.length > 0 && <section className="project-detail-section">
                        <h3>Key capabilities</h3>
                        <ul className="detail-list">{details.keyFeatures.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                    </section>}

                    <section className="project-detail-section">
                        <h3>Technology stack</h3>
                        <div className="project-tags">{project.technologies.map((tech) => <span key={tech} className="tag">{tech}</span>)}</div>
                    </section>

                    {project.liveLink && <div className="project-platform-link"><a className="button button-primary" href={project.liveLink} target="_blank" rel="noopener noreferrer">Visit company platform <FiArrowUpRight aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a><p>External company site. An account may be required.</p></div>}
                </div>
            </div>
        </dialog>
    );
}
