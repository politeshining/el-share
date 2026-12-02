import { useEffect } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { X } from "lucide-react";

const QRScanner = ({ onScan, onClose }) => {
    useEffect(() => {
        const scanner = new Html5Qrcode("el-share-qr-reader");
        let isActive = true;

        const startScanner = async () => {
            try {
                await scanner.start(
                    { facingMode: "environment" },
                    {
                        fps: 10,
                        qrbox: { width: 250, height: 250 },
                    },
                    (decodedText) => {
                        if (!isActive) return;

                        isActive = false;

                        scanner.stop().then(() => {
                            onScan(decodedText);
                        }).catch(console.error);
                    },
                    () => { }
                );

                if (!isActive) {
                    await scanner.stop();
                    await scanner.clear();
                }
            } catch (error) {
                if (isActive) {
                    console.error("QR scanner error:", error);
                }
            }
        };

        startScanner();

        return () => {
            isActive = false;

            if (scanner.isScanning) {
                scanner.stop()
                    .then(() => scanner.clear())
                    .catch(console.error);
            }
        };
    }, [onScan]);

    return (
        <div className="fixed inset-0 z-110 flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm tab-content">
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#171717] p-6 shadow-2xl">
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-[#EAE5DF]">
                        Scan QR Code
                    </h2>

                    <button
                        onClick={onClose}
                        className="text-2xl text-[#88827D] transition hover:text-white"
                        aria-label="Close scanner"
                    >
                        <X size={24} />
                    </button>
                </div>

                <p className="mb-5 text-sm leading-6 text-[#88827D]">
                    Point your camera at the QR code displayed on the sending device.
                </p>

                <div
                    id="el-share-qr-reader"
                    className="overflow-hidden rounded-xl"
                />
            </div>
        </div>
    );
};

export default QRScanner;