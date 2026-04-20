import assert from "node:assert/strict";

import {
  validateBookForm,
  validateContactForm,
} from "../../lib/forms/validation";
import { parseUtmParams } from "../../lib/forms/utm";

const invalidContact = validateContactForm({
  name: "",
  email: "bad-email",
  company: "",
  message: "",
});

assert.equal(invalidContact.success, false, "Expected invalid contact payload to fail");
assert.equal(invalidContact.errors.name, "请输入姓名", "Expected contact name validation message");
assert.equal(invalidContact.errors.email, "请输入有效邮箱", "Expected contact email validation message");
assert.equal(invalidContact.errors.company, "请输入公司名称", "Expected company validation message");
assert.equal(invalidContact.errors.message, "请描述你的流程问题", "Expected message validation message");

const validContact = validateContactForm({
  name: "张三",
  email: "zhangsan@example.com",
  company: "倾听网络",
  message: "我们想先优化线索跟进流程。",
});

assert.equal(validContact.success, true, "Expected valid contact payload to pass");

const invalidBook = validateBookForm({
  name: "",
  email: "bad-email",
  company: "",
  teamSize: "",
  useCase: "",
});

assert.equal(invalidBook.success, false, "Expected invalid booking payload to fail");
assert.equal(invalidBook.errors.teamSize, "请选择团队规模", "Expected team size validation message");
assert.equal(invalidBook.errors.useCase, "请描述优先流程", "Expected use case validation message");

const validBook = validateBookForm({
  name: "李四",
  email: "lisi@example.com",
  company: "示例公司",
  teamSize: "50-200",
  useCase: "先优化客服和工单升级流程。",
});

assert.equal(validBook.success, true, "Expected valid booking payload to pass");

const utmValues = parseUtmParams(
  "https://example.com/book?utm_source=wechat&utm_medium=social&utm_campaign=q2-launch",
);

assert.equal(utmValues.utm_source, "wechat", "Expected utm_source to be parsed");
assert.equal(utmValues.utm_medium, "social", "Expected utm_medium to be parsed");
assert.equal(utmValues.utm_campaign, "q2-launch", "Expected utm_campaign to be parsed");
assert.equal(utmValues.utm_term, "", "Expected missing utm_term to default to empty string");
