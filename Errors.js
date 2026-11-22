/* ============================================================================
   JAVASCRIPT & API ERROR HANDLING CHEAT SHEET
   ============================================================================
   Errors fall into 3 main categories:
   1. JavaScript Runtime Errors (Bugs in your own code)
   2. Network / Connection Errors (Couldn't reach the server at all)
   3. HTTP Status Errors (Reached the server, but server replied with an error)
   ============================================================================ */






// ============================================================================
// 1. JAVASCRIPT RUNTIME ERRORS (Bugs in your code -> triggers `catch`)
// ============================================================================
// - SyntaxError:    Typo in code structure (missing bracket, extra semicolon)
// - ReferenceError: Using a variable that doesn't exist or wrong capitalization
//                   (e.g., declaring `inStock` but typing `instock`)
// - TypeError:      Doing an invalid action on a type (e.g., reading a property
//                   of `undefined`, or treating a non-function like a function)






// ============================================================================
// 2. NETWORK & CONNECTION ERRORS (No server response -> triggers `catch`)
// ============================================================================
// - Failed to fetch: User is offline, Wi-Fi dropped, or domain doesn't exist
// - CORS Error:      Browser blocked the request due to server security rules
// - Timeout Error:   Connection took too long and was cut off
// - JSON Parse Error: Tried `response.json()` when server sent HTML/broken text






// ============================================================================
// 3. HTTP STATUS CODES (Server responded, check `response.ok`!)
// ============================================================================
// Quick Rule of Thumb:
//   2xx = Success (200 OK, 201 Created)
//   3xx = Redirect (301 Moved Permanently)
//   4xx = CLIENT ERROR (Frontend / You messed up)
//   5xx = SERVER ERROR (Backend / Server crashed)

// --- 4xx Client Errors ---
//   400 Bad Request:       Sent broken data or missing required fields
//   401 Unauthorized:      Not logged in, or auth token expired
//   403 Forbidden:         Logged in, but no permission (e.g., user on admin route)
//   404 Not Found:         URL or requested resource ID does not exist
//   429 Too Many Requests: Hit the API too fast (Rate Limited)

// --- 5xx Server Errors ---
//   500 Internal Server Error: Backend code crashed / unhandled server bug
//   502 Bad Gateway:           Server got an invalid response from another server
//   503 Service Unavailable:   Server overloaded or down for maintenance
//   504 Gateway Timeout:       Backend took too long (e.g., slow database query)






// ============================================================================
// 4. COMPLETE ASYNC / AWAIT ERROR HANDLING TEMPLATE (THE `fetch` TRAP)
// ============================================================================
// CRITICAL RULE: `fetch()` does NOT automatically jump to `catch` on 404 or 500!
// Because the server replied, `fetch()` treats it as a completed request.
// You MUST check `if (!response.ok)` and manually `throw new Error(...)`.

async function fetchWithProperErrorHandling(url) {
    try {
        // Step 1: Make the request (Network/CORS failures jump straight to `catch`)
        let response = await fetch(url);

        // Step 2: Manually catch 4xx and 5xx HTTP errors
        if (!response.ok) {
            if (response.status === 401) throw new Error("401: Please log in first.");
            if (response.status === 403) throw new Error("403: Access denied.");
            if (response.status === 404) throw new Error("404: Data not found.");
            if (response.status >= 500)  throw new Error(`${response.status}: Server error, try later.`);
            
            throw new Error(`HTTP Error! Status: ${response.status}`);
        }

        // Step 3: Parse JSON (Broken JSON triggers SyntaxError -> jumps to `catch`)
        let data = await response.json();
        console.log("SUCCESS:", data);
        return data;

    } catch (error) {
        // Handles ALL error types in one place:
        // - Network / Wi-Fi drops
        // - Thrown 404 / 500 HTTP errors
        // - JS Syntax / Reference / Type errors
        console.error("CAUGHT ERROR:", error.message);
    }
}

// Example usage:
// fetchWithProperErrorHandling("https://api.example.com/items/1");