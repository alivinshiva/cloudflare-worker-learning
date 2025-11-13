import { Hono } from 'hono'

const app = new Hono()


app.post('/api/v1/user', (c) => {
	return c.json({
		"message" : "hello from /api/v1/user"
	})
})

app.post('/api/v1/signup', async (c) => {
	const body = await c.req.json()
	console.log(body);
	console.log(c.req.header("Auth"));
	console.log(c.req.query("userId"));
	
	
	return c.json({
		"message" : "hello from /api/v1/signup"
	})
})

app.post('/api/v1/signin', (c) => {
	return c.json({
		"message" : "hello from /api/v1/signin"
	})
})


app.post('/api/v1/todo', (c) => {
	return c.json({
		"message" : "hello from /api/v1/todo"
	})
})
app.get('/', (c) => {
  return c.text('Hello Hono!')
})

export default app
