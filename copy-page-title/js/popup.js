console.log("popup.js");

async function getTitleAndLink() {

    const tabs = await chrome.tabs.query({ active: true, currentWindow: true })
    let title = '';
    let url = '';
    if (tabs && tabs.length > 0) {
        title = tabs[0].title;
        url = tabs[0].url;
        console.log("current tab title1:", title, "url: ", url);
    }

    const titleEle = document.getElementById("title");
    titleEle.innerText = "Title: " + title;
    const linkEle = document.getElementById("link");
    linkEle.innerText = "Link: " + url;

    await navigator.clipboard.writeText(`[${title}](${url})`)
}

getTitleAndLink()