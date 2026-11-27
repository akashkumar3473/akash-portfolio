import { useEffect, useRef, useState } from "react";
import { ExternalLink, X, ZoomIn } from "lucide-react";
import "../styles/certificates.css";

const certificates = [
    {
        id: 1,
        title: "MySQL",
        organization: "Oracle",
        date: "2024",
        image: "/images/oracle.png",
        credentialUrl: "https://drive.google.com/file/d/1KfjvexhBpSafNSNVMXst2OdQiPuu0C34/view",
    },
    {
        id: 2,
        title: "Networking",
        organization: "Cisco",
        date: "Apr 2025",
        image: "/images/Cisco.png",
        credentialUrl: "https://drive.google.com/file/d/1VHLtYUGxL2yhF935vpnnhOviP7Y6I4ZJ/view?usp=drive_link",
    },
    {
        id: 3,
        title: "Data Science Job Simulation",
        organization: "Forage",
        date: "Jun 2025",
        image: "/images/job.png",
        credentialUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/tMjbs76F526fF5v3G/NjynCWzGSaWXQCxSX_tMjbs76F526fF5v3G_HBTM2TnYjfRfyFZgY_1748782234604_completion_certificate.pdf",
    },
];

function Certificates() {
    const [selectedCert, setSelectedCert] = useState(null);
    const dialogRef = useRef(null);
    const openerRef = useRef(null);

    useEffect(() => {
        if (selectedCert && !dialogRef.current.open) {
            dialogRef.current.showModal();
        }
    }, [selectedCert]);

    function closePreview() {
        dialogRef.current.close();
    }

    function onPreviewClose() {
        setSelectedCert(null);
        openerRef.current?.focus();
    }

    return (
        <section id="certificates" className="section">
            <h2>Certificates</h2>
            <div className="certificates-grid">
                {certificates.map((cert) => (
                    <article key={cert.id} className="certificate-card">
                        <img
                            src={cert.image}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="certificate-image"
                        />
                        <div className="certificate-content">
                            <h3>{cert.title}</h3>
                            <p>{cert.organization}</p>
                            <span>{cert.date}</span>
                            <button
                                type="button"
                                className="certificate-preview"
                                aria-label={`Preview certificate: ${cert.title}`}
                                aria-haspopup="dialog"
                                onClick={(event) => {
                                    openerRef.current = event.currentTarget;
                                    setSelectedCert(cert);
                                }}
                            >
                                <ZoomIn size={16} aria-hidden="true" />
                                Preview certificate
                            </button>
                        </div>
                    </article>
                ))}
            </div>

            <dialog
                ref={dialogRef}
                className="certificate-dialog"
                aria-labelledby="certificate-preview-title"
                onClose={onPreviewClose}
                onClick={(event) => {
                    if (event.target === event.currentTarget) {
                        closePreview();
                    }
                }}
            >
                {selectedCert && (
                    <div className="certificate-dialog-content">
                        <button
                            type="button"
                            className="certificate-dialog-close"
                            aria-label="Close certificate preview"
                            onClick={closePreview}
                        >
                            <X size={22} aria-hidden="true" />
                        </button>
                        <img
                            src={selectedCert.image}
                            alt={`${selectedCert.title} certificate`}
                            className="certificate-dialog-image"
                        />
                        <div className="certificate-dialog-info">
                            <h2 id="certificate-preview-title">{selectedCert.title}</h2>
                            <p>{selectedCert.organization}</p>
                            <span>{selectedCert.date}</span>

                            <a
                                href={selectedCert.credentialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="certificate-verify"
                            >
                                Verify credential
                                <ExternalLink size={16} aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                )}
            </dialog>
        </section>
    );
}

export default Certificates;
