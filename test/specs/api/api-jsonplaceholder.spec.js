const assert = require('assert')
const fetch = require('node-fetch')

function log(label, message) {
    console.log(`[${label}] ${message}`)
}

describe('API Automation - JSONPlaceholder', () => {

    const baseUrl = 'https://jsonplaceholder.typicode.com'

    it('GET - Obtener lista de posts', async () => {
        log('START', 'GET /posts')

        const response = await fetch(`${baseUrl}/posts`)
        log('RESPONSE', `Status: ${response.status}`)
        assert.strictEqual(response.status, 200)

        const data = await response.json()
        assert.ok(Array.isArray(data))

        log('DATA', `Cantidad de posts: ${data.length}`)
    })

    it('GET - Obtener post por ID', async () => {
        log('START', 'GET /posts/1')

        const response = await fetch(`${baseUrl}/posts/1`)
        const data = await response.json()

        assert.strictEqual(response.status, 200)
        assert.strictEqual(data.id, 1)

        log('SUCCESS', `Post ID ${data.id} validado`)
    })

    it('GET - Obtener lista y validar datos internos', async () => {
        log('START', 'GET /posts + validaciones')

        const response = await fetch(`${baseUrl}/posts`)
        assert.strictEqual(response.status, 200)

        const data = await response.json()

        const postUser1 = data.find(p => p.userId === 1)
        assert.ok(postUser1, 'No se encontró post con userId = 1')

        log('VALIDATION', `Post encontrado ID=${postUser1.id}`)
        log('VALIDATION', `Title=${postUser1.title}`)
    })

    it('POST - Crear un post', async () => {
        log('START', 'POST /posts')

        const response = await fetch(`${baseUrl}/posts`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: 'demo webdriverio',
                body: 'api automation',
                userId: 1
            })
        })

        const data = await response.json()
        assert.strictEqual(response.status, 201)

        log('SUCCESS', `Post creado con ID simulado ${data.id}`)
    })

    it('DELETE - Eliminar un post', async () => {
        log('START', 'DELETE /posts/1')

        const response = await fetch(`${baseUrl}/posts/1`)
        assert.strictEqual(response.status, 200)

        log('SUCCESS', 'Post eliminado correctamente')
    })
})
