/**
 * Form component for adding/editing expenses
 */

import React from "react";
import { Category, ExpenseFormData } from "../types";
import {
  TextField,
  SelectBox,
  Button,
  HStack,
  VStack,
  MarginBase,
  MessageBlock,
} from "../vibes";
import { useExpenseForm } from "../hooks/useExpenseForm";

interface ExpenseFormProps {
  initialData?: Partial<ExpenseFormData>;
  onSubmit: (data: ExpenseFormData) => Promise<void>;
  onCancel?: () => void;
  categories: Category[];
  isLoadingCategories?: boolean;
  categoryLoadError?: string;
  onCreateCategory: (name: string) => Promise<Category>;
  submitLabel?: string;
}

export function ExpenseForm({
  initialData,
  onSubmit,
  onCancel,
  categories,
  isLoadingCategories = false,
  categoryLoadError,
  onCreateCategory,
  submitLabel = "Add Expense",
}: ExpenseFormProps) {
  const { formData, errors, isSubmitting, handleChange, handleSubmit } =
    useExpenseForm({
      initialData,
      onSubmit,
    });
  const [isAddingCategory, setIsAddingCategory] = React.useState(false);
  const [newCategoryName, setNewCategoryName] = React.useState("");
  const [categoryError, setCategoryError] = React.useState("");
  const [isCreatingCategory, setIsCreatingCategory] = React.useState(false);

  const categoryOptions = categories.map((category) => ({
    value: category.name,
    label: category.name,
  }));

  const categoryLabelStyle: React.CSSProperties = {
    fontSize: "0.875rem",
    fontWeight: 600,
  };

  const handleCreateCategory = async () => {
    const trimmedName = newCategoryName.trim();
    if (!trimmedName) {
      setCategoryError("Category name is required");
      return;
    }

    setIsCreatingCategory(true);
    setCategoryError("");

    try {
      const category = await onCreateCategory(trimmedName);
      handleChange("category", category.name);
      setNewCategoryName("");
      setIsAddingCategory(false);
    } catch (error) {
      setCategoryError(
        error instanceof Error ? error.message : "Failed to create category",
      );
    } finally {
      setIsCreatingCategory(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <VStack gap={2}>
      <TextField
        label="Amount"
        type="number"
        step="0.01"
        placeholder="0.00"
        value={formData.amount}
        onChange={(e) => handleChange("amount", e.target.value)}
        error={errors.amount}
        fullWidth
        required
      />

      <TextField
        label="Description"
        type="text"
        placeholder="Enter description"
        value={formData.description}
        onChange={(e) => handleChange("description", e.target.value)}
        error={errors.description}
        fullWidth
        required
      />

      <div>
        <HStack alignItems="center" justifyContent="space-between" gap={1.5}>
          <span style={categoryLabelStyle}>Category</span>
          <Button
            type="button"
            variant="secondary"
            size="small"
            onClick={() => {
              setIsAddingCategory((current) => !current);
              setCategoryError("");
            }}
          >
            {isAddingCategory ? "Cancel" : "+ Add Category"}
          </Button>
        </HStack>

        {categoryLoadError && (
          <MessageBlock error mt={1}>
            {categoryLoadError}
          </MessageBlock>
        )}

        <SelectBox
          label="Category"
          visuallyHiddenLabel
          mt={1}
          options={categoryOptions}
          value={formData.category}
          onChange={(e) => handleChange("category", e.target.value)}
          error={errors.category}
          disabled={
            isLoadingCategories ||
            Boolean(categoryLoadError) ||
            categoryOptions.length === 0
          }
          fullWidth
          required
        />

        {isAddingCategory && (
          <MarginBase mt={1.5}>
            <HStack gap={1} alignItems="flex-start">
              <TextField
                type="text"
                placeholder="New category name"
                value={newCategoryName}
                onChange={(e) => {
                  setNewCategoryName(e.target.value);
                  if (categoryError) {
                    setCategoryError("");
                  }
                }}
                error={categoryError}
                fullWidth
              />
              <Button
                type="button"
                size="medium"
                disabled={isCreatingCategory}
                onClick={handleCreateCategory}
              >
                {isCreatingCategory ? "Saving..." : "Save"}
              </Button>
            </HStack>
          </MarginBase>
        )}
      </div>

      <TextField
        label="Date"
        type="date"
        value={formData.date}
        onChange={(e) => handleChange("date", e.target.value)}
        error={errors.date}
        fullWidth
        required
      />

      <HStack gap={1} mt={1}>
        <Button type="submit" disabled={isSubmitting} fullWidth>
          {isSubmitting ? "Submitting..." : submitLabel}
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
        )}
      </HStack>
      </VStack>
    </form>
  );
}
