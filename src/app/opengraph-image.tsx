import { ImageResponse } from "next/og";
import { profile } from "@/data/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name.en} — ${profile.role.en}`;

export default function OpengraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    background: "#070b13",
                    backgroundImage:
                        "linear-gradient(to right, #1a2740 1px, transparent 1px), linear-gradient(to bottom, #1a2740 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                    padding: "80px",
                    position: "relative",
                }}
            >
                <div
                    style={{
                        position: "absolute",
                        top: -160,
                        left: 300,
                        width: 700,
                        height: 420,
                        background: "#2de59b",
                        opacity: 0.14,
                        filter: "blur(140px)",
                        borderRadius: 999,
                    }}
                />

                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 36 }}>
                    <div
                        style={{ width: 12, height: 12, borderRadius: 999, background: "#2de59b" }}
                    />
                    <div style={{ fontSize: 22, color: "#2de59b", letterSpacing: 4 }}>
                        {profile.handle.toUpperCase()}
                    </div>
                </div>

                <div
                    style={{
                        fontSize: 96,
                        fontWeight: 700,
                        color: "#e8f0fa",
                        lineHeight: 1,
                        letterSpacing: -3,
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    <span>{profile.firstName.en}</span>
                    <span style={{ color: "#2de59b" }}>{profile.lastName.en}</span>
                </div>

                <div style={{ marginTop: 40, fontSize: 32, color: "#9db0cb" }}>
                    {profile.role.en}
                </div>

                <div
                    style={{
                        marginTop: 56,
                        display: "flex",
                        gap: 14,
                        fontSize: 20,
                        color: "#6b7f9f",
                    }}
                >
                    {["Flutter", "Next.js", "TypeScript", "Supabase"].map((tag) => (
                        <div
                            key={tag}
                            style={{
                                border: "1px solid #1a2740",
                                borderRadius: 6,
                                padding: "8px 16px",
                            }}
                        >
                            {tag}
                        </div>
                    ))}
                </div>
            </div>
        ),
        size,
    );
}
