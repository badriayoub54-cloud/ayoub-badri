const { test, expect } = require('@playwright/test');

test('Membre du jury saisit note et appréciation pour la soutenance', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Évaluation de soutenance/);

  // Remplir la note et l'appréciation
  await page.fill('#note', '16.5');
  await page.fill('#appreciation', 'Très bonne présentation, claire et dynamique, bonnes réponses.');

  // Soumettre
  await page.click('button[type="submit"]');

  // Vérifier le message de succès
  const successMessage = page.locator('#message .success');
  await expect(successMessage).toHaveText('✅ Évaluation enregistrée avec succès !');

  // Vérifier la persistance (localStorage)
  const stored = await page.evaluate(() => localStorage.getItem('evaluation'));
  expect(stored).not.toBeNull();
  const evaluation = JSON.parse(stored);
  expect(evaluation.note).toBe('16.5');
  expect(evaluation.appreciation).toContain('Très bonne présentation');
});