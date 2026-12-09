const accountStorageKey = "sinema.accounts";
const passwordIterations = 310000;

function getCrypto() {
  if (!window.crypto?.subtle || !window.crypto.getRandomValues) {
    throw new Error("Secure password verification is unavailable. Open this site using HTTPS or localhost.");
  }
  return window.crypto;
}

function encodeBase64(bytes) {
  return window.btoa(String.fromCharCode(...bytes));
}

function decodeBase64(value) {
  return Uint8Array.from(window.atob(value), (character) => character.charCodeAt(0));
}

function readAccounts() {
  const storedAccounts = window.localStorage.getItem(accountStorageKey);
  if (storedAccounts === null) return [];

  const accounts = JSON.parse(storedAccounts);
  if (
    !Array.isArray(accounts) ||
    accounts.some(
      (account) =>
        !account ||
        typeof account.email !== "string" ||
        typeof account.salt !== "string" ||
        typeof account.hash !== "string"
    )
  ) {
    throw new Error("Saved account data is invalid. Clear this site's saved data and sign up again.");
  }
  return accounts;
}

async function hashPassword(password, salt) {
  const crypto = getCrypto();
  const passwordKey = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const hash = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: passwordIterations },
    passwordKey,
    256
  );
  return new Uint8Array(hash);
}

function matchesHash(actual, expected) {
  if (actual.length !== expected.length) return false;
  let difference = 0;
  for (let index = 0; index < actual.length; index += 1) {
    difference |= actual[index] ^ expected[index];
  }
  return difference === 0;
}

async function registerAccount(email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  const accounts = readAccounts();

  if (accounts.some((account) => account.email === normalizedEmail)) {
    throw new Error("An account with this email already exists. Please sign in instead.");
  }

  const crypto = getCrypto();
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await hashPassword(password, salt);
  accounts.push({
    email: normalizedEmail,
    salt: encodeBase64(salt),
    hash: encodeBase64(hash),
  });
  window.localStorage.setItem(accountStorageKey, JSON.stringify(accounts));
}

async function verifyAccount(email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  const account = readAccounts().find((savedAccount) => savedAccount.email === normalizedEmail);
  if (!account) return false;

  const salt = decodeBase64(account.salt);
  const expectedHash = decodeBase64(account.hash);
  const actualHash = await hashPassword(password, salt);
  return matchesHash(actualHash, expectedHash);
}

window.SinemaAuth = Object.freeze({ registerAccount, verifyAccount });
