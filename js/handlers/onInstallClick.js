// show the browser's "Install app" dialog (saved from the beforeinstallprompt event)
async function onInstallClick(){
  const prompt = state.installPrompt;
  if (!prompt) return;
  prompt.prompt();
  await prompt.userChoice;
  state.installPrompt = null;   // the saved prompt can only be used once
  $('install').hidden = true;
}
