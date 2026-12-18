import hashlib
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest

from scripts.check_site import check_site

ROOT = Path(__file__).resolve().parents[1]


def hashes(directory):
    return {str(file.relative_to(directory)): hashlib.sha256(file.read_bytes()).hexdigest()
            for file in directory.rglob('*') if file.is_file()}


class BuildChecks(unittest.TestCase):
    def test_home_skill_cards_do_not_require_footer_link(self):
        subprocess.run(['node', '-e', '''
            const assert = require('node:assert/strict');
            const {update} = require('./src/content/home-skills.cjs');
            const source = '<section class="skills section-block" id="habilidades"><h2>Habilidades</h2></section>';
            const result = update(source);
            assert.equal((result.match(/<details class="project-learning">/g) || []).length, 3);
            for (const title of ['Wireless Cooking', 'Piano Soulmate', 'Bastión Executive']) {
                assert.ok(result.includes('<strong>' + title + '</strong>'));
            }
            assert.ok(!result.includes('section-more'));
            assert.equal(update(result), result);
        '''], cwd=ROOT, check=True, capture_output=True)

    def test_clean_and_repeatable_build(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            shutil.copytree(ROOT / 'src', root / 'src')
            for name in ('build-pages.cjs', 'prepare-vercel.cjs', 'deployment-config.json'):
                shutil.copy2(ROOT / name, root / name)
            sources = hashes(root / 'src')
            subprocess.run(['node', 'build-pages.cjs'], cwd=root, check=True, capture_output=True)
            first = hashes(root / 'dist')
            self.assertEqual(check_site(root / 'dist'), [])
            subprocess.run(['node', 'build-pages.cjs'], cwd=root, check=True, capture_output=True)
            self.assertEqual(first, hashes(root / 'dist'))
            self.assertEqual(sources, hashes(root / 'src'))
            subprocess.run(['node', 'prepare-vercel.cjs'], cwd=root, check=True, capture_output=True)
            self.assertEqual(check_site(root / 'vercel-public'), [])


if __name__ == '__main__':
    unittest.main()
