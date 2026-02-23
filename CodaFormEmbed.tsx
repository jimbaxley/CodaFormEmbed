import { addPropertyControls, ControlType } from "framer"
import * as React from "react"

/**
 * Coda Form Embed Component
 * Embeds a Coda form with light mode preference and reduced padding
 * 
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */
export default function CodaFormEmbed(props) {
    const {
        formUrl = "https://coda.io/embed/Y3bjpxm_Nj",
        minHeight = 800,
        marketSource = "",
    } = props

    // Add theme parameter to force light mode and optional market source
    const url = new URL(formUrl)
    url.searchParams.set("theme", "light")
    if (marketSource) {
        url.searchParams.set("marketsource", marketSource)
    }
    const embedUrl = url.toString()

    // Send message to iframe to request light mode
    React.useEffect(() => {
        const iframe = document.querySelector(
            'iframe[src*="coda.io"]'
        ) as HTMLIFrameElement
        if (iframe) {
            // Attempt to communicate with iframe for theme change
            setTimeout(() => {
                iframe.contentWindow?.postMessage(
                    { type: "setTheme", theme: "light" },
                    "*"
                )
            }, 1000)
        }
    }, [embedUrl])

    return (
        <div
            style={{
                width: "100%",
                height: "100%",
                minHeight: `${minHeight}px`,
                position: "relative",
                overflow: "hidden",
                padding: 0,
                margin: 0,
                boxSizing: "border-box",
            }}
        >
            <iframe
                src={embedUrl}
                style={{
                    width: "100%",
                    height: "100%",
                    minHeight: `${minHeight}px`,
                    border: "none",
                    padding: 0,
                    margin: 0,
                    boxSizing: "border-box",
                    display: "block",
                }}
                allow="fullscreen"
                title="Coda Form"
            />
        </div>
    )
}

// Framer property controls
addPropertyControls(CodaFormEmbed, {
    formUrl: {
        type: ControlType.String,
        title: "Form URL",
        defaultValue: "https://coda.io/embed/Y3bjpxm_Nj",
        description: "The Coda embed URL",
    },
    marketSource: {
        type: ControlType.String,
        title: "Market Source",
        defaultValue: "",
        description: "Appends ?marketsource=VALUE to the embed URL (optional)",
    },
    minHeight: {
        type: ControlType.Number,
        title: "Min Height",
        defaultValue: 800,
        min: 400,
        max: 2000,
        step: 50,
        displayStepper: true,
    },
})
