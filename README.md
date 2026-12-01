# Northstar — team task board starter

A standalone task board for [Azure App Service Builder](https://builder.appservice.azure.com/docs/). Create, edit, move, and delete cards across **To do**, **In progress**, and **Done**. Five fictional tasks get you started.

Tasks are stored in `localStorage` for this browser profile and site address. They survive a reload, but **aren't shared** between browsers, devices, or deployments. Clearing site data resets the board. No database or external service is required. For shared persistence, use the [Azure Cosmos DB version](https://github.com/AzureAppService/app-service-builder-task-board-cosmosdb).

![Northstar task board with five fictional tasks across three columns](docs/task-board.png)

## Run locally

Install Git and Python 3, then serve the static files:

```bash
git clone https://github.com/AzureAppService/app-service-builder-task-board.git
cd app-service-builder-task-board
python3 -m http.server 8080 --bind 127.0.0.1 --directory public
```

Open `http://127.0.0.1:8080`. Choose **New task**, enter a title, then choose **Save task**. Edit the card and choose a different **Column** to move it. Reload to verify the change, then delete the card. Open a private window to see the original board in a separate storage profile.

With Node.js 24 installed, run `node --test` to check task validation and local persistence.

## Deploy to App Service Builder

Use an Azure subscription with permission to create Builder apps in a [supported region](https://builder.appservice.azure.com/docs/resources/regions/). Builder is a development/test preview.

### Builder Portal

1. Fork the sample. In the [Builder Portal](https://builder.appservice.azure.com/), select **Create > Let Builder handle it**, authorize the Builder GitHub App for the fork, and select the fork and branch. Use the repository root.
2. Select your test subscription, resource group and region, then **Create and deploy**. The manifest publishes `public/`; there is no runtime to configure.
3. Wait for success in **Versions**, open the runtime URL from **Overview**, and repeat the local verification steps. Local and hosted sites have separate boards.

### Builder CLI

Install the [Builder CLI](https://builder.appservice.azure.com/docs/guides/deploy-zip-source/) and Azure CLI. Sign in to both using `builder login` and `az login`. From the sample root, replace the placeholders and use a new resource group dedicated to the tutorial:

```bash
SUBSCRIPTION='<test subscription ID>'
GROUP='<new test resource group name>'
APP='<unique task board app name>'
REGION='westus2'

az group create --subscription "$SUBSCRIPTION" --name "$GROUP" --location "$REGION"
builder manifest validate .
builder app create --subscription "$SUBSCRIPTION" --resource-group "$GROUP" --location "$REGION" --name "$APP" --yes
builder app deploy --subscription "$SUBSCRIPTION" --resource-group "$GROUP" --name "$APP" --source .
builder app show --subscription "$SUBSCRIPTION" --resource-group "$GROUP" --name "$APP"
```

Open the runtime URL in the app details. To deploy a ZIP instead of a directory, run `zip -r task-board.zip builder.yaml public` from the sample root and replace `--source .` with `--source-archive ./task-board.zip --manifest ./builder.yaml`. The separate manifest must match the root copy in the ZIP byte for byte.

## Clean up your test resources

Delete the tutorial's app in the Builder Portal or use `builder app delete --subscription "$SUBSCRIPTION" --resource-group "$GROUP" --name "$APP"`. Delete the resource group only if you created it for this tutorial and it contains nothing else you need. Clearing this site's browser data is separate from deleting the app.

## Make it yours

Change the demo tasks and column labels in `public/tasks.mjs`, the layout and theme in `public/index.html` and `public/styles.css`, and browser persistence in `public/storage.mjs`.
