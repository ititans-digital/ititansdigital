/** An address on this site ("/plans") or a full web address. Never a script. */
export const isAddress = (text) => /^(\/(?![/\\])|#|https?:\/\/)[^\s<>"\\]*$/.test(text);
