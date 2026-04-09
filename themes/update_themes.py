import os
import re
import glob

themes_dir = r'c:\Users\abcd\OneDrive\Desktop\livepagedesigns\themes'
files = glob.glob(os.path.join(themes_dir, '*.html'))
files.sort()

# Keep only the numbered themes
theme_files = [f for f in files if re.match(r'\d{2}-.*\.html$', os.path.basename(f))]

css_replacement = '''        .theme-navigation {
            position: fixed;
            bottom: 1.5rem;
            left: 50%;
            transform: translateX(-50%);
            z-index: 100;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            background: rgba(0, 0, 0, 0.6);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            padding: 0.5rem;
            border-radius: 9999px;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .theme-nav-btn {
            color: #fff;
            text-decoration: none;
            padding: 0.375rem 0.75rem;
            border-radius: 9999px;
            font-size: 0.75rem;
            font-weight: 600;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            gap: 0.25rem;
            background: rgba(255, 255, 255, 0.05);
        }

        .theme-nav-btn:hover {
            background: rgba(255, 255, 255, 0.2);
        }

        .theme-label-text {
            color: #fff;
            font-size: 0.75rem;
            font-weight: 600;
            letter-spacing: 0.05em;
            padding: 0 0.75rem;
            border-left: 1px solid rgba(255, 255, 255, 0.2);
            border-right: 1px solid rgba(255, 255, 255, 0.2);
            font-family: 'Inter', sans-serif;
            white-space: nowrap;
        }'''

for i, f in enumerate(theme_files):
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    # Replace CSS
    content = re.sub(r'\s*\.theme-label\s*\{[^}]+\}', '\n' + css_replacement, content)
    
    # Replace the HTML tag
    m = re.search(r'<div class="theme-label[^>]*>([^<]+)</div>', content)
    if m:
        label_text = m.group(1)
        prev_idx = (i - 1) % len(theme_files)
        next_idx = (i + 1) % len(theme_files)
        
        prev_link = os.path.basename(theme_files[prev_idx])
        next_link = os.path.basename(theme_files[next_idx])
        
        html_replacement = f'''<div class="theme-navigation">
            <a href="{prev_link}" class="theme-nav-btn">&larr; Prev</a>
            <span class="theme-label-text">{label_text}</span>
            <a href="{next_link}" class="theme-nav-btn">Next &rarr;</a>
        </div>'''
        
        content = content.replace(m.group(0), html_replacement)
    
    with open(f, 'w', encoding='utf-8') as file:
        file.write(content)

print(f'Processed {len(theme_files)} theme files.')
