import { Hono } from 'hono'
import { PrismaClient } from './generated/prisma/edge'
import { withAccelerate } from '@prisma/extension-accelerate'


const app = new Hono()


app.post('/api/v1/user', (c) => {
	return c.json({
		"message": "hello from /api/v1/user"
	})
})

app.post('/api/v1/signup', async (c) => {
	const body = await c.req.json()
	const prisma = new PrismaClient({
				// @ts-ignore
		datasourceUrl: c.env.DATABASE_URL,
	}).$extends(withAccelerate())

	const user = await prisma.user.create({
		data: {
			name: body.name,
			email: body.email,
			password: body.password
		}
	})


	return c.json({
		"message": `Hello from ${user.name}`,
		id: user.id
	})
})

app.post('/api/v1/signin', (c) => {
	return c.json({
		"message": "hello from /api/v1/signin"
	})
})



app.post('/api/v1/todo', async (c) => {
	try {
		const todo = await c.req.json()
		const prisma = new PrismaClient({
					// @ts-ignore
			datasourceUrl: c.env.DATABASE_URL,
		}).$extends(withAccelerate())
		const createTodo = await prisma.todo.create({
			data: todo
		})	
		return c.json(createTodo)
	} catch (error) {
		if (error instanceof SyntaxError) {
			return c.json({ error: 'Invalid JSON in request body' }, 400)
		}
		return c.json({ error: 'Failed to create todo', details: error instanceof Error ? error.message : 'Unknown error' }, 500)
	}
})


app.get('/', (c) => {
	return c.text('Hello Hono!')
})

export default app
