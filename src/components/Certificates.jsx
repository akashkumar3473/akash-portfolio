import React, { useState } from "react";

import {
    X,
    Award,
    ExternalLink,
    ZoomIn,
} from "lucide-react";

import "../styles/certificates.css";

function Certificates() {
    const [selectedCert, setSelectedCert] = useState(null);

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
            date: "june 2025",
            image: "/images/job.png",
            credentialUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/tMjbs76F526fF5v3G/NjynCWzGSaWXQCxSX_tMjbs76F526fF5v3G_HBTM2TnYjfRfyFZgY_1748782234604_completion_certificate.pdf",
        },
    ];
    return (
        <section
            id="certificates"
            className="section"
        >
            <h2>Certificates</h2>
            <div className="certificates-grid">
                {certificates.map((cert) => (
                    <div
                        key={cert.id}
                        className="certificate-card"
                        onClick={() => setSelectedCert(cert)}
                    >
                        <div className="certificate-image-wrapper">
                            <img
                                src={cert.image}
                                alt={cert.title}
                                className="certificate-image"
                            />
                            <div className="certificate-overlay">
                                <ZoomIn size={30} />
                                <span>View Certificate</span>
                            </div>
                        </div>
                        <div className="certificate-content">
                            <h3>{cert.title}</h3>
                            <p>{cert.organization}</p>
                            <span>{cert.date}</span>
                        </div>
                    </div>
                ))}
            </div>
            {selectedCert && (
                <div
                    className="certificate-modal"
                    onClick={() => setSelectedCert(null)}
                >
                    <div
                        className="certificate-modal-content"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="modal-close-btn"
                            onClick={() => setSelectedCert(null)}
                        >
                            <X size={24} />
                        </button>
                        <img
                            src={selectedCert.image}
                            alt={selectedCert.title}
                            className="modal-full-img"
                        />
                        <div className="modal-info">
                            <div className="modal-badge">
                                <Award size={18} />
                                Certificate
                            </div>

                            <h2>{selectedCert.title}</h2>
                            <p>{selectedCert.organization}</p>
                            <span>{selectedCert.date}</span>

                            {selectedCert.credentialUrl && (
                                <a
                                    href={selectedCert.credentialUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="verify-btn"
                                >
                                    <ExternalLink size={18} />
                                    Verify
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default Certificates;