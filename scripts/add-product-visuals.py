"""Regenerate optional product educational figures after canonical detail generation."""
from pathlib import Path
import re
from visual_explainers import CSS, figure
root=Path(__file__).resolve().parents[1]
for model in ('ess10','series_ascend'):
    for lang in ('en','zh','es','ru'):
        path=root/'products'/f'{model}-{lang}.html'
        src=path.read_text()
        src=re.sub(r'<figure class="explain-figure" id="visual-explainer">.*?</figure>', '', src, flags=re.S)
        src=src.replace(CSS+'\n','')
        assert src.count('</dl>')==1, path
        src=src.replace('</head>',CSS+'\n</head>',1).replace('</dl>','</dl>'+figure(model,lang),1)
        path.write_text(src)
