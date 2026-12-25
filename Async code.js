//Task 1:
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function iterateWithAsyncAwait(values) {
  for (const value of values) {
    console.log(value);
    await delay(1000);
  }
}
//example
iterateWithAsyncAwait(["alpha", "beta", "gamma"]);

//Task 2:
function fakeApiFetch() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: 1, status: "ok", payload: ["itemA", "itemB"] });
    }, 1000);
  });
}

async function awaitCall() {
  const data = await fakeApiFetch();
  console.log("API data:", data);
}

// Example
awaitCall();

//Task 3:
function unreliableApiFetch(shouldFail = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Network timeout"));
      } else {
        resolve({ message: "Loaded successfully" });
      }
    }, 1000);
  });
}

async function awaitCallSafe(shouldFail = true) {
  try {
    const data = await unreliableApiFetch(shouldFail);
    console.log("API data:", data);
  } catch (error) {
    console.error("Unable to load data right now. Please try again later.");
  }
}

// Example
awaitCallSafe(true);


//Part B 
async function stepOne() {
  await delay(1000);
  console.log("Step 1 complete");
}

async function stepTwo() {
  await delay(1000);
  console.log("Step 2 complete");
}

async function stepThree() {
  await delay(1000);
  console.log("Step 3 complete");
}

async function chainedAsyncFunctions() {
  await stepOne();
  await stepTwo();
  await stepThree();
}

// Example
chainedAsyncFunctions();



//Task 4:
function fetchUsers() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(["Ada", "Linus"]), 1000);
  });
}

function fetchPosts() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(["Post 1", "Post 2"]), 1200);
  });
}

async function concurrentRequests() {
  const [users, posts] = await Promise.all([fetchUsers(), fetchPosts()]);
  console.log("Combined results:", { users, posts });
}

// Example
concurrentRequests();


//Task 5:
async function parallelCalls(urls) {
  try {
    const responses = await Promise.all(urls.map((url) => fetch(url)));
    const data = await Promise.all(
      responses.map((res) => {
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        return res.json();
      })
    );
    console.log("Responses:", data);
  } catch (error) {
    console.error("Failed to fetch one or more URLs:", error.message);
  }
}

// Example (Node 18+ or browser)
parallelCalls([
  "https://jsonplaceholder.typicode.com/todos/1",
  "https://jsonplaceholder.typicode.com/todos/2",
]);