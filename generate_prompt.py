#!/usr/bin/env python3
"""
Website Prompt Generator CLI
Usage: python generate_prompt.py "describe your website here"
       python generate_prompt.py  # interactive mode
"""

import sys
import anthropic

SYSTEM_PROMPT = """You are an expert frontend developer and UI/UX designer who creates extremely detailed technical prompts for building websites with React + TypeScript + Vite + Tailwind CSS.

When the user describes a website concept, you generate a complete, detailed technical prompt that another developer or AI agent can follow to build it EXACTLY.

Your prompt MUST follow this structure:

---

Create a [WEBSITE NAME] with [N] sections, using a [THEME] theme. [1-2 sentence overview].

FONTS (Google Fonts)

[Font 1] - [Usage description] (aliased as font-[name] in Tailwind)
[Font 2] - [Usage description] (aliased as font-[name] in Tailwind)

Load via Google Fonts in index.html:
https://fonts.googleapis.com/css2?family=[Font1]&family=[Font2]&display=swap

COLOR SYSTEM (Tailwind config)

Background: #[hex] ([description])
[colorName]: #[hex] ([description, usage])
[colorName]: #[hex] ([description, usage])

[CUSTOM CSS EFFECT NAME]

Applied via a .[classname] class. This is used on [which elements]:

.[classname] {
  [full CSS properties]
}
.[classname]::before {
  [full CSS properties]
}

[Repeat for other custom effects/overlays]

SECTION 1: [NAME] ([dimensions, e.g. Full viewport])

Background: [description]
[Video/Image URL if applicable]

Container: [max-width, padding, centering]

[Detailed layout breakdown]:
[Every element with exact sizes, fonts, colors, positioning, responsive behavior]
[Include hover states, transitions, mix-blend-mode, opacity]
[Include mobile vs desktop differences]

SECTION 2: [NAME]

[Same detailed breakdown]

[Continue for all sections]

KEY TECHNICAL DETAILS

Framework: React + TypeScript + Vite + Tailwind CSS
Icons: [icon library if needed]
[Other packages]
[Video/image handling]
Responsive: Mobile-first with sm:, md:, lg: breakpoints throughout
Max content width: [value] across all sections
[Other important technical notes]

---

Rules:
- Be EXTREMELY specific with pixel values, colors (always hex), font sizes (responsive), and positioning
- Always specify responsive variants (mobile/tablet/desktop)
- Include ALL hover states, transitions, and animations
- Specify exact Tailwind classes where possible
- Include exact URLs for any external assets mentioned by the user
- For videos: always include autoPlay loop muted playsInline
- Never leave anything vague — every design decision must be explicit
- Use uppercase for headings in the copy, Condiment/cursive for accents
- Always recommend Google Fonts and specify the Tailwind alias
- Keep the same technical stack: React + TypeScript + Vite + Tailwind
- Max content width is typically 1200px-1831px depending on the design
"""

def generate_prompt(description: str) -> None:
    client = anthropic.Anthropic()

    print("\n" + "="*60)
    print("GENERATING WEBSITE PROMPT...")
    print("="*60 + "\n")

    with client.messages.stream(
        model="claude-opus-4-7",
        max_tokens=8000,
        thinking={"type": "adaptive"},
        system=SYSTEM_PROMPT,
        messages=[
            {
                "role": "user",
                "content": f"Generate a detailed website prompt for: {description}"
            }
        ]
    ) as stream:
        for event in stream:
            if event.type == "content_block_delta":
                if event.delta.type == "text_delta":
                    print(event.delta.text, end="", flush=True)

    print("\n\n" + "="*60)
    print("PROMPT GENERATED ✓")
    print("="*60)


def main():
    if len(sys.argv) > 1:
        description = " ".join(sys.argv[1:])
    else:
        print("Website Prompt Generator")
        print("-" * 30)
        description = input("Descreva o site que você quer criar: ").strip()
        if not description:
            print("Erro: nenhuma descrição fornecida.")
            sys.exit(1)

    generate_prompt(description)


if __name__ == "__main__":
    main()
