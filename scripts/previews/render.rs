// Run as an example in the release's zeta-capsule crate via refresh.mjs.
use std::{env, fs, path::Path};

use zeta_capsule::{PopupContent, render_capsule_argb};
use zeta_frontend::popup::voice::VoiceCapsule;
use zeta_types::{Candidate, CandidateLang, CandidateSource, ThemeConfig};

fn choices() -> PopupContent {
    let candidates = env::args()
        .skip(2)
        .map(|word| Candidate {
            text: word,
            raw_input: "shijie".into(),
            lang: CandidateLang::Chinese,
            score: 1.0,
            source: CandidateSource::Rime,
            comment: None,
        })
        .collect();
    PopupContent::Candidates {
        composition: None,
        candidates,
        selected_index: 0,
        page_label: None,
        show_page_keys: false,
        grid: false,
    }
}

fn main() {
    let output = env::args().nth(1).unwrap();
    for preset in ["macos-light", "macos-dark"] {
        let theme = ThemeConfig::preset(preset);
        let examples = [
            ("choices", choices()),
            (
                "hint",
                PopupContent::from_hint("世界 (Tab→视界 · Alt+BS撤回)", false),
            ),
            (
                "suggest",
                PopupContent::from_hint("语义建议: 视界和平 → 世界和平 (Alt+Return 采纳)", true),
            ),
            (
                "accepted",
                PopupContent::from_hint("已修正: 视界和平 → 世界和平 (Alt+BS撤回)", true),
            ),
            ("privacy", PopupContent::from_hint("隐私直通", false)),
            (
                "voice",
                PopupContent::Voice(VoiceCapsule::Recording {
                    levels: [
                        1, 3, 2, 5, 3, 7, 6, 7, 4, 3, 2, 7, 5, 3, 4, 2, 5, 7, 4, 1, 3,
                    ],
                    seconds: 6,
                    remaining: 114,
                    local: true,
                    preview: String::new(),
                }),
            ),
        ];
        for (name, content) in examples {
            let (_, _, w, h, mut bgra) = render_capsule_argb(&theme, &content, 360).unwrap();
            // Cairo returns premultiplied BGRA. WebP stores straight alpha.
            for pixel in bgra.chunks_exact_mut(4) {
                let a = pixel[3] as u32;
                if a > 0 && a < 255 {
                    for channel in &mut pixel[..3] {
                        *channel = ((*channel as u32 * 255 + a / 2) / a).min(255) as u8;
                    }
                }
            }
            let file = format!("{preset}-{name}-{w}x{h}.bgra");
            fs::write(Path::new(&output).join(file), bgra).unwrap();
        }
    }
}
