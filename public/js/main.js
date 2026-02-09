const output = document.querySelector("#output-feeds");
const input = document.querySelector("#input-form");
const getsFeedsButton = document.querySelector("#get-feeds-btn");
const postFeedButton = document.querySelector("#post-feeds-btn");

async function getFeeds() {
  try {
    const res = await fetch("http://localhost:8000/api/feeds");
    if(!res.ok) {
        return new Error("Something went wrong while fetching feeds");
    }

    const feeds = await res.json();

    output.innerHTML = '';

    feeds.forEach((feed) => {
        const feedEl = document.createElement('div');
        feedEl.classList.add('category-card'); 
        feedEl.textContent = feed.context
        output.appendChild(feedEl);
    });
  } catch (error) {
    console.log("Error fetching feeds: ", error);
  }
}

async function postFeed() {
    try {
        input.innerHTML = '';
        const postEl = document.createElement('form');
        postEl.classList.add('post-form');

        const contextInput = document.createElement('input');
        contextInput.type = 'text';
        contextInput.placeholder = 'Enter the Context of the feed';
        contextInput.name = 'context';
        contextInput.required = true;

        const submitBtn = document.createElement('button');
        submitBtn.type = 'submit';
        submitBtn.textContent = 'Post Feed';
        submitBtn.className = 'btn-header';

        postEl.append(contextInput, submitBtn);
        input.appendChild(postEl);

        postEl.addEventListener('submit', async (e) => {
            e.preventDefault();
            const context = contextInput.value.trim();
            const payload = { context };
            await fetch("http://localhost:8000/api/feeds", {method: 'POST', headers: {'Content-Type': 'application/json; charset=UTF-8',}, body: JSON.stringify(payload)});
            submitBtn.textContent = 'Submitted';
            submitBtn.disabled = true;
            contextInput.disabled = true;
        })
    } catch (error) {
        console.log('error: ', error)
    }
}

//event listener
getsFeedsButton.addEventListener('click', getFeeds);
postFeedButton.addEventListener('click', postFeed);