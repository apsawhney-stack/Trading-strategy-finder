import { test, expect } from '@playwright/test';

test('Homepage has accessible elements', async ({ page }) => {
  // Mock the API response to return some sources so FilterChips is rendered
  // Based on useSources.ts, it calls `${API_BASE}/api/sources`
  // The API_BASE defaults to http://localhost:8001
  await page.route('**/api/sources', async route => {
    const json = {
      sources: [
        {
          id: '1',
          source_type: 'youtube',
          title: 'Test Strategy',
          author: 'Test Author',
          url: 'http://youtube.com/watch?v=123',
          published_date: '2023-01-01',
          extracted_data: {
            strategy_name: { value: 'Iron Condor' },
            setup_rules: {
              underlying: { value: 'SPY' },
              dte: { value: 30 }
            }
          },
          quality_metrics: {
            specificity_score: 8,
            trust_score: 9
          }
        }
      ]
    };
    await route.fulfill({ json });
  });

  await page.goto('/');

  // Wait for loading to finish
  await expect(page.locator('.spinner')).not.toBeVisible();

  // Check URL Input (always visible)
  const urlInput = page.getByLabel('URL to extract strategy from');
  await expect(urlInput).toBeVisible();

  // Check Search Input (visible only when sources exist)
  const searchInput = page.getByLabel('Search strategies, authors...');
  await expect(searchInput).toBeVisible();

  // Check Search Icon is hidden
  const searchIcon = page.locator('.search-icon');
  await expect(searchIcon).toHaveAttribute('aria-hidden', 'true');

  // Check Filter Chips have aria-pressed
  const spyChip = page.getByRole('button', { name: 'SPY' });
  await expect(spyChip).toBeVisible();
  await expect(spyChip).toHaveAttribute('aria-pressed', 'false');
  await spyChip.click();
  await expect(spyChip).toHaveAttribute('aria-pressed', 'true');

  // Check Sort Button
  const sortButton = page.locator('.sort-button');
  await expect(sortButton).toHaveAttribute('aria-haspopup', 'listbox');
  await expect(sortButton).toHaveAttribute('aria-expanded', 'false');

  // Open Sort Dropdown
  await sortButton.click();
  await expect(sortButton).toHaveAttribute('aria-expanded', 'true');

  // Check Sort Options
  const sortOptions = page.getByRole('option');
  const firstOption = sortOptions.first();
  await expect(firstOption).toBeVisible();
  // One of them should be selected (likely Specificity by default)
  const specificityOption = page.locator('.sort-option').filter({ hasText: 'Specificity' });
  await expect(specificityOption).toHaveAttribute('aria-selected', 'true');
});
