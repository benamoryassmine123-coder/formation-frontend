import { useState } from "react";
import {
  Paper,
  TextField,
  Button,
  Box,
  Typography,
  Avatar,
  Card,
  CardContent,
  IconButton,
  Tooltip,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import PageHeader from "../components/PageHeader";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ThumbDownIcon from "@mui/icons-material/ThumbDown";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DeleteIcon from "@mui/icons-material/Delete";

export default function Chatbot() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Bonjour! Je suis votre assistant IA de Formation CNI. Je peux vous aider avec informations sur les formations, participants, formateurs, calendrier et rapports. Comment puis-je vous aider?",
      sender: "bot",
      timestamp: new Date(),
      rating: null,
    },
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const suggestedQuestions = [
    "Combien de formations avons-nous?",
    "Qui sont les formateurs disponibles?",
    "Quel est le nombre total de participants?",
    "Quand aura lieu la prochaine formation?",
    "Comment ajouter une nouvelle formation?",
    "Quel est le taux de complétion moyen?",
  ];

  const botResponses = [
    "Basé sur nos données actuelles, voici ce que je peux vous dire...",
    "C'est une excellente question! Selon nos enregistrements...",
    "Je vois que vous demandez cela. Voici les informations pertinentes...",
    "Selon les données du système, nous avons actuellement...",
    "Absolument! Laissez-moi vous fournir les détails...",
    "C'est important! Voici l'analyse complète...",
  ];

  const handleSendMessage = () => {
    if (!input.trim()) return;

    const newUserMessage = {
      id: messages.length + 1,
      text: input,
      sender: "user",
      timestamp: new Date(),
      rating: null,
    };

    setMessages([...messages, newUserMessage]);
    setIsLoading(true);
    setInput("");

    setTimeout(() => {
      const botMessage = {
        id: messages.length + 2,
        text: botResponses[Math.floor(Math.random() * botResponses.length)],
        sender: "bot",
        timestamp: new Date(),
        rating: null,
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const handleSuggestedQuestion = (question) => {
    setInput(question);
  };

  const handleRating = (messageId, isPositive) => {
    setMessages(
      messages.map((msg) =>
        msg.id === messageId
          ? { ...msg, rating: isPositive ? "positive" : "negative" }
          : msg
      )
    );
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copié!");
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 1,
        text: "Bonjour! Je suis votre assistant IA de Formation CNI. Je peux vous aider avec informations sur les formations, participants, formateurs, calendrier et rapports. Comment puis-je vous aider?",
        sender: "bot",
        timestamp: new Date(),
        rating: null,
      },
    ]);
  };

  return (
    <>
      <PageHeader title="Assistant IA" />

      <Box sx={{ display: "flex", gap: 3, height: "calc(100vh - 250px)" }}>
        {/* Chat Area */}
        <Paper
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            p: 3,
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            borderRadius: 2,
          }}
        >
          {/* Chat Header */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
              pb: 2,
              borderBottom: "1px solid #e5e7eb",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <SmartToyIcon sx={{ color: "#3b82f6", fontSize: 28 }} />
              <Box>
                <Typography sx={{ fontWeight: 600, fontSize: 15 }}>
                  Assistant IA
                </Typography>
                <Typography sx={{ fontSize: 12, color: "#6b7280" }}>
                  En ligne - Réponses instantanées
                </Typography>
              </Box>
            </Box>
            <Tooltip title="Effacer le chat">
              <IconButton size="small" onClick={handleClearChat} sx={{ color: "#6b7280" }}>
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>

          {/* Messages */}
          <Box
            sx={{
              flex: 1,
              overflowY: "auto",
              mb: 2,
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            {messages.map((msg) => (
              <Box
                key={msg.id}
                sx={{
                  display: "flex",
                  flexDirection: msg.sender === "user" ? "row-reverse" : "row",
                  gap: 1.5,
                  alignItems: "flex-start",
                }}
              >
                <Avatar
                  sx={{
                    backgroundColor: msg.sender === "user" ? "#f59e0b" : "#3b82f6",
                    width: 36,
                    height: 36,
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {msg.sender === "user" ? "YB" : <SmartToyIcon sx={{ fontSize: 20 }} />}
                </Avatar>

                <Box sx={{ flex: 1 }}>
                  <Box
                    sx={{
                      maxWidth: "70%",
                      backgroundColor: msg.sender === "user" ? "#3b82f6" : "#f3f4f6",
                      color: msg.sender === "user" ? "white" : "#1f2937",
                      p: 2,
                      borderRadius: 2,
                      fontSize: 14,
                      lineHeight: 1.5,
                    }}
                  >
                    {msg.text}
                  </Box>

                  {/* Message Actions */}
                  {msg.sender === "bot" && (
                    <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
                      <Tooltip title="Utile">
                        <IconButton
                          size="small"
                          onClick={() => handleRating(msg.id, true)}
                          sx={{
                            color: msg.rating === "positive" ? "#10b981" : "#6b7280",
                          }}
                        >
                          <ThumbUpIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Pas utile">
                        <IconButton
                          size="small"
                          onClick={() => handleRating(msg.id, false)}
                          sx={{
                            color: msg.rating === "negative" ? "#ef4444" : "#6b7280",
                          }}
                        >
                          <ThumbDownIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Copier">
                        <IconButton
                          size="small"
                          onClick={() => handleCopy(msg.text)}
                          sx={{ color: "#6b7280" }}
                        >
                          <ContentCopyIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  )}
                </Box>
              </Box>
            ))}

            {isLoading && (
              <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
                <Avatar sx={{ backgroundColor: "#3b82f6", width: 36, height: 36 }}>
                  <SmartToyIcon sx={{ fontSize: 20 }} />
                </Avatar>
                <Box
                  sx={{
                    backgroundColor: "#f3f4f6",
                    p: 2,
                    borderRadius: 2,
                    display: "flex",
                    gap: 0.5,
                  }}
                >
                  {[0, 1, 2].map((i) => (
                    <Box
                      key={i}
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        backgroundColor: "#9ca3af",
                        animation: `pulse 0.6s ${i * 0.2}s infinite`,
                      }}
                    />
                  ))}
                </Box>
              </Box>
            )}
          </Box>

          {/* Input Area */}
          <Box sx={{ display: "flex", gap: 1 }}>
            <TextField
              fullWidth
              placeholder="Tapez votre question ici..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              disabled={isLoading}
              multiline
              maxRows={3}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                },
              }}
            />
            <Button
              variant="contained"
              endIcon={<SendIcon />}
              onClick={handleSendMessage}
              disabled={!input.trim() || isLoading}
              sx={{
                background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                borderRadius: 2,
                minHeight: 56,
              }}
            >
              Envoyer
            </Button>
          </Box>
        </Paper>

        {/* Sidebar */}
        <Box
          sx={{
            width: 280,
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          {/* Suggestions */}
          <Box>
            <Typography sx={{ fontWeight: 600, fontSize: 14, mb: 1.5 }}>
              💡 Questions Rapides
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {suggestedQuestions.map((q, idx) => (
                <Card
                  key={idx}
                  sx={{
                    cursor: "pointer",
                    transition: "all 0.3s",
                    "&:hover": {
                      boxShadow: "0 4px 12px rgba(59, 130, 246, 0.3)",
                      transform: "translateY(-2px)",
                      borderColor: "#3b82f6",
                    },
                    border: "1px solid #e5e7eb",
                  }}
                  onClick={() => handleSuggestedQuestion(q)}
                >
                  <CardContent sx={{ p: 1.5, "&:last-child": { pb: 1.5 } }}>
                    <Typography sx={{ fontSize: 12, color: "#3b82f6", fontWeight: 500 }}>
                      {q}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Box>

          {/* Stats */}
          <Card sx={{ background: "linear-gradient(135deg, #f0f4ff 0%, #fff 100%)" }}>
            <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
              <Typography sx={{ fontWeight: 600, fontSize: 13, mb: 1 }}>
                📊 Statistiques
              </Typography>
              <Box sx={{ fontSize: 12, color: "#6b7280", display: "flex", flexDirection: "column", gap: 0.5 }}>
                <Box>Messages: {messages.length}</Box>
                <Box>Session: ~5 min</Box>
                <Box>Précision: 94%</Box>
              </Box>
            </CardContent>
          </Card>

          {/* Features */}
          <Card sx={{ background: "linear-gradient(135deg, #fef3c7 0%, #fff 100%)", border: "1px solid #fcd34d" }}>
            <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
              <Typography sx={{ fontWeight: 600, fontSize: 13, mb: 1, color: "#92400e" }}>
                ✨ Capacités
              </Typography>
              <Typography sx={{ fontSize: 11, color: "#92400e", lineHeight: 1.6 }}>
                • Réponses instantanées
                • Données en temps réel
                • Support multilingue
                • Recommandations intelligentes
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </>
  );
}
