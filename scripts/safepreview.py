import gradio as gr

from modules import script_callbacks, shared


def on_ui_settings():
    if not hasattr(shared, "opts") or shared.opts is None:
        return

    section = ("safepreview", "SafePreview")
    shared.opts.add_option(
        "safepreview_strength",
        shared.OptionInfo(
            35,
            "Gaussian blur strength (%)",
            gr.Slider,
            {"minimum": 0, "maximum": 100, "step": 1},
            section=section,
        ).info(
            "0% = no blur, 100% = maximum Gaussian blur. "
            "Blurs only the UI display (output gallery, thumbnails, Live Preview, "
            "video player, and fullscreen lightbox); saved image files are never modified. "
            "Click 'Apply settings' after changing."
        ),
    )


script_callbacks.on_ui_settings(on_ui_settings)
