import unittest

from app import app, get_reply


class ChatTests(unittest.TestCase):
    def setUp(self):
        app.config.update(TESTING=True)
        self.client = app.test_client()

    def test_get_reply_greeting(self):
        self.assertIn("Namaste", get_reply("Hello"))

    def test_get_reply_empty_message(self):
        self.assertIn("Kuch likhiye", get_reply(""))

    def test_chat_endpoint(self):
        response = self.client.post("/api/chat", json={"message": "What is your name?"})
        self.assertEqual(response.status_code, 200)
        self.assertIn("Miss Priti", response.get_json()["reply"])

    def test_chat_endpoint_rejects_non_string_message(self):
        response = self.client.post("/api/chat", json={"message": 123})
        self.assertEqual(response.status_code, 400)

    def test_avatar_endpoint(self):
        response = self.client.get("/avatar")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.mimetype, "image/jpeg")
        response.close()


if __name__ == "__main__":
    unittest.main()
