#!/usr/bin/env python3
"""Regression checks for the static browser security policy generator."""
import base64
import hashlib
import importlib.util
from pathlib import Path
import tempfile
import unittest

spec = importlib.util.spec_from_file_location("security_meta", Path(__file__).with_name("apply-security-meta.py"))
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

class SecurityMetaTest(unittest.TestCase):
    def test_hash_and_seo_preserved(self):
        code = "\nwindow.test = 42;\n"
        body = '<!doctype html><html><head><meta charset="utf-8"><link rel="canonical" href="/a"><link rel="alternate" hreflang="fr" href="/fr/a"><script type="application/ld+json">{"@type":"Article"}</script><script>'+code+'</script></head><body>Test</body></html>'
        out = module.transform(body)
        expected = 'sha256-'+base64.b64encode(hashlib.sha256(code.encode()).digest()).decode()
        self.assertIn(expected, out)
        self.assertNotIn("script-src &#x27;self&#x27; &#x27;unsafe-inline&#x27;", out)
        self.assertEqual(body,module.MARKER.sub("",out))
        self.assertEqual(out,module.transform(out))
        self.assertLess(out.index('data-anthrise-security'),out.index('<script'))

    def test_implicit_head_and_existing_protection(self):
        body='<!doctype html><html><meta charset="utf-8"><meta name="referrer" content="strict-origin-when-cross-origin"><meta http-equiv="Content-Security-Policy" content="base-uri \'self\'"><script>let z=5</script><body>Body'
        out=module.transform(body)
        self.assertLess(out.index('data-anthrise-security'),out.index('<script'))
        self.assertEqual(out.count('name="referrer"'),1)
        self.assertEqual(module.MARKER.sub("",out),body)

    def test_foreign_script_is_rejected(self):
        for src in ('https://other.example/test.js','//other.example/test.js','data:text/javascript,alert(1)'):
            with self.subTest(src=src),self.assertRaises(ValueError):
                module.transform('<html><head><script src="'+src+'"></script></head></html>')

    def test_refresh_after_inline_edit(self):
        original=module.transform('<html><head><script>const x=1;</script></head></html>')
        edited=original.replace('const x=1;','const x=2;')
        new=module.transform(edited)
        self.assertNotEqual(edited,new)
        self.assertEqual(new,module.transform(new))

if __name__=="__main__":
    unittest.main()
