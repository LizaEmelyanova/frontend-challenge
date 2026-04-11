const API_KEY = 'live_g0OZ5HlKVWiIWYDa9q9ty29XU3lmy1yzTm3Rc2eBRwdLdiJ8GL3qqtPA8etlaXys'
const BASE_URL = 'https://api.thecatapi.com/v1/'

export const getAllCats = async () => {
    const response = await fetch(
        `${BASE_URL}images/search?limit=20`,
        {
            headers: {
                'x-api-key': API_KEY,
                "content-type":"application/json"
            }
        });

    if (!response.ok) {
        throw new Error(`Не удалось получить данные, status: ${response.status}`)
    }

    const data = await response.json()
    return data
}
     
