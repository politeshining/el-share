
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check } from "lucide-react";

const SharingPanel = () => {
    const navigate = useNavigate();

    const [showModal, setShowModal] = useState(false);
    const [dontShowAgain, setDontShowAgain] = useState(false);

    const handleReceiveClick = () => {
        const hasSeenGuidance = localStorage.getItem("elShareNetworkGuidance");

        if (hasSeenGuidance === "true") {
            navigate("/receive");
            return;
        }

        setShowModal(true);
    };

    const handleContinue = () => {
        if (dontShowAgain) {
            localStorage.setItem("elShareNetworkGuidance", "true");
        }

        setShowModal(false);
        navigate("/receive");
    };

    return (
        <>
            <section className="mt-16 rounded-2xl border border-white/10 bg-[#171717] p-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-xl font-semibold">Start sharing</h3>
                        <p className="mt-2 text-sm text-[#88827D]">
                            Connect another device to begin transferring files.
                        </p>
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#7F2929]/15 text-[#7F2929]">
                        <span className="text-2xl">⇄</span>
                    </div>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <Link to="/send" className="rounded-xl bg-[#7F2929] px-6 py-5 text-left transition-colors hover:bg-[#963737]">
                        <p className="text-lg font-semibold text-white">Send files</p>
                        <p className="mt-2 text-sm text-white/70">
                            Share files from this device.
                        </p>
                    </Link>

                    <button
                        onClick={handleReceiveClick}
                        className="rounded-xl border border-white/10 bg-[#202020] px-6 py-5 text-left transition-colors hover:bg-[#292929]"
                    >
                        <p className="text-lg font-semibold">Receive files</p>
                        <p className="mt-2 text-sm text-[#88827D]">
                            Receive files from another device.
                        </p>
                    </button>
                </div>

                <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#88827D] transition" />

                    <p className="text-sm text-[#88827D]">
                        No device connected
                    </p>
                </div>
            </section>

            {showModal && (
                <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm tab-content"
                    onClick={() => setShowModal(false)}
                >
                    <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#171717] p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-[#EAE5DF]">
                                Before you connect
                            </h2>

                            <button
                                onClick={() => setShowModal(false)}
                                className="text-2xl text-[#88827D] transition hover:text-white"
                                aria-label="Close modal"
                            >
                                &times;
                            </button>
                        </div>

                        <p className="text-sm leading-7 text-[#88827D]">
                            To connect your devices, make sure both devices
                            are connected to the same Wi-Fi network.
                        </p>

                        <p className="mt-3 text-sm leading-7 text-[#88827D]">
                            Alternatively, you can turn on the hotspot on
                            either device and connect the other device to it.
                        </p>

                        <div className="mt-6 flex items-start gap-3">
                            {/* <input
                                type="checkbox"
                                id="dontShowAgain"
                                checked={dontShowAgain}
                                onChange={(e) => setDontShowAgain(e.target.checked)}
                                className="mt-1 h-4 w-4 accent-[#7F2929]"
                            />

                            <label
                                htmlFor="dontShowAgain"
                                className="text-sm text-[#EAE5DF]"
                            >
                                Don't show this again on this device.
                            </label> */}

                            <input
                                type="checkbox"
                                id="dontShowAgain"
                                checked={dontShowAgain}
                                onChange={(e) => setDontShowAgain(e.target.checked)}
                                className="peer sr-only"
                            />

                            <label
                                htmlFor="dontShowAgain"
                                className="flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-md border border-white/20 bg-[#202020] transition-all duration-200 peer-checked:border-[#7F2929] peer-checked:bg-[#7F2929] peer-focus-visible:ring-2 peer-focus-visible:ring-[#7F2929]/50"
                            >
                                <Check
                                    size={13}
                                    strokeWidth={3}
                                    className={`text-white transition-all duration-200 ${dontShowAgain
                                        ? "scale-100 opacity-100"
                                        : "scale-50 opacity-0"
                                        }`}
                                />
                            </label>
                            <label
                                htmlFor="dontShowAgain"
                                className="cursor-pointer text-sm text-[#EAE5DF]"
                            >
                                Don't show this again on this device.
                            </label>
                        </div>

                        <button
                            onClick={handleContinue}
                            className="mt-7 w-full rounded-xl bg-[#7F2929] px-6 py-3 font-semibold text-white transition hover:bg-[#963737]"
                        >
                            Continue
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default SharingPanel;
