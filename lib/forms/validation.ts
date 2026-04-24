import type {
  BookFormValues,
  ContactFormValues,
  FormErrors,
  ValidationResult,
} from "../../types/forms";

import { emptyUtmFields } from "./utm";

function hasEmailShape(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function buildContactDefaults(
  input: Partial<ContactFormValues>,
): ContactFormValues {
  return {
    name: input.name?.trim() ?? "",
    email: input.email?.trim() ?? "",
    company: input.company?.trim() ?? "",
    message: input.message?.trim() ?? "",
    ...emptyUtmFields(),
    ...input,
  };
}

function buildBookDefaults(input: Partial<BookFormValues>): BookFormValues {
  return {
    name: input.name?.trim() ?? "",
    email: input.email?.trim() ?? "",
    company: input.company?.trim() ?? "",
    teamSize: input.teamSize?.trim() ?? "",
    useCase: input.useCase?.trim() ?? "",
    ...emptyUtmFields(),
    ...input,
  };
}

export function validateContactForm(
  input: Partial<ContactFormValues>,
): ValidationResult<ContactFormValues> {
  const data = buildContactDefaults(input);
  const errors: FormErrors<ContactFormValues> = {};

  if (!data.name) {
    errors.name = "请输入姓名";
  }

  if (!hasEmailShape(data.email)) {
    errors.email = "请输入有效邮箱";
  }

  if (!data.company) {
    errors.company = "请输入公司名称";
  }

  if (!data.message) {
    errors.message = "请描述你的流程问题";
  }

  return {
    success: Object.keys(errors).length === 0,
    data,
    errors,
  };
}

export function validateBookForm(
  input: Partial<BookFormValues>,
): ValidationResult<BookFormValues> {
  const data = buildBookDefaults(input);
  const errors: FormErrors<BookFormValues> = {};

  if (!data.name) {
    errors.name = "请输入姓名";
  }

  if (!hasEmailShape(data.email)) {
    errors.email = "请输入有效邮箱";
  }

  if (!data.company) {
    errors.company = "请输入公司名称";
  }

  if (!data.teamSize) {
    errors.teamSize = "请选择团队规模";
  }

  if (!data.useCase) {
    errors.useCase = "请描述优先流程";
  }

  return {
    success: Object.keys(errors).length === 0,
    data,
    errors,
  };
}
