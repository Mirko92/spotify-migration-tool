import React, { useState } from 'react';
import { 
  Container, Typography, Box, Button, Paper, Grid, Card, CardContent, CardActions, 
  Chip, LinearProgress, Alert, Link, TextField, Accordion, AccordionSummary, AccordionDetails 
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { 
  MusicNote as MusicNoteIcon, 
  SwapHoriz as SwapHorizIcon, 
  QueueMusic as QueueMusicIcon,
  CheckCircle as CheckCircleIcon,
  RadioButtonUnchecked as RadioButtonUncheckedIcon,
  AutoAwesome as AutoAwesomeIcon,
  Security as SecurityIcon,
  Speed as SpeedIcon,
  ExpandMore as ExpandMoreIcon,
  HelpOutline as HelpOutlineIcon,
  CheckCircleOutline as CheckCircleOutlineIcon,
  Block as BlockIcon,
  MenuBook as MenuBookIcon,
  CompareArrows as CompareArrowsIcon
} from '@mui/icons-material';
import { getConfiguredClientId, getRedirectUris, setConfiguredClientId } from '../services/authService';

const Home = ({ authStatus }) => {
  const navigate = useNavigate();
  const { sourceAuthenticated, destAuthenticated } = authStatus;
  const [clientIdInput, setClientIdInput] = useState(getConfiguredClientId());
  const [clientIdSaved, setClientIdSaved] = useState(!!getConfiguredClientId());
  const redirectUris = getRedirectUris();

  const handleSaveClientId = () => {
    const normalizedClientId = clientIdInput.trim();
    setConfiguredClientId(normalizedClientId);
    setClientIdSaved(!!normalizedClientId);
    setClientIdInput(normalizedClientId);
  };

  const getProgressValue = () => {
    if (sourceAuthenticated && destAuthenticated) return 100;
    if (sourceAuthenticated || destAuthenticated) return 50;
    return 0;
  };

  const steps = [
    {
      title: '1. Connetti Account Sorgente',
      description: 'Autorizza l\'account Spotify da cui vuoi trasferire i dati',
      icon: <MusicNoteIcon sx={{ fontSize: 40, color: '#1DB954' }} />,
      completed: sourceAuthenticated,
      action: !sourceAuthenticated ? () => navigate('/auth/source') : null,
      buttonText: 'Connetti Sorgente'
    },
    {
      title: '2. Connetti Account Destinazione',
      description: 'Autorizza l\'account Spotify verso cui trasferire i dati',
      icon: <SwapHorizIcon sx={{ fontSize: 40, color: '#1DB954' }} />,
      completed: destAuthenticated,
      action: sourceAuthenticated && !destAuthenticated ? () => navigate('/auth/destination') : null,
      buttonText: 'Connetti Destinazione'
    },
    {
      title: '3. Avvia Migrazione',
      description: 'Seleziona e trasferisci playlist, brani salvati e artisti seguiti',
      icon: <QueueMusicIcon sx={{ fontSize: 40, color: '#1DB954' }} />,
      completed: sourceAuthenticated && destAuthenticated,
      action: sourceAuthenticated && destAuthenticated ? () => navigate('/preview') : null,
      buttonText: 'Inizia Migrazione'
    }
  ];

  const features = [
    {
      icon: <AutoAwesomeIcon sx={{ fontSize: 48, color: '#1DB954' }} />,
      title: 'Migrazione Completa',
      description: 'Trasferisci playlist, brani salvati, artisti seguiti e molto altro'
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 48, color: '#1DB954' }} />,
      title: 'Sicuro e Privato',
      description: 'Utilizziamo l\'API ufficiale Spotify. I tuoi dati non vengono mai memorizzati'
    },
    {
      icon: <SpeedIcon sx={{ fontSize: 48, color: '#1DB954' }} />,
      title: 'Veloce e Affidabile',
      description: 'Processo di migrazione ottimizzato con gestione intelligente degli errori'
    }
  ];

  const comparisons = [
    {
      feature: 'Limite di Brani Trasferibili',
      ours: 'Nessun limite (Trasferisci migliaia di brani)',
      others: 'Bloccato a 500 tracce (richiede piano a pagamento)'
    },
    {
      feature: 'Prezzo del Servizio',
      ours: '100% Gratuito e Open',
      others: 'Abbonamenti mensili da 4,50€ a 10,00€'
    },
    {
      feature: 'Privacy & Sicurezza Credenziali',
      ours: 'Elaborazione 100% nel tuo browser (OAuth PKCE)',
      others: 'Token e dati trasferiti su server cloud terzi'
    },
    {
      feature: 'Brani Preferiti (Liked Songs)',
      ours: 'Inclusi gratuitamente con copia 1:1',
      others: 'Spesso limitati o esclusi nei piani gratuiti'
    }
  ];

  const faqs = [
    {
      question: 'Come trasferire playlist e brani tra due account Spotify?',
      answer: 'Il procedimento è immediato: configuri il tuo Client ID Spotify gratuito, colleghi il primo account (sorgente) da cui estrarre la musica, quindi colleghi il secondo account (destinazione). Dalla schermata di anteprima puoi selezionare singolarmente le playlist, l\'intera raccolta di brani piaciuti e gli artisti da copiare, per poi avviare il trasferimento automatico con un solo clic.'
    },
    {
      question: 'I dati sull\'account Spotify originale vengono cancellati o modificati?',
      answer: 'No, assolutamente! Il tool esegue una duplicazione di sola lettura dall\'account di origine. Tutte le playlist, i brani salvati, gli album e gli artisti sul vecchio account rimangono al 100% intatti e inalterati.'
    },
    {
      question: 'C\'è un limite al numero di canzoni o playlist che posso trasferire?',
      answer: 'Nessun limite. A differenza dei servizi commerciali come TuneMyMusic, Soundiiz o FreeYourMusic che impongono restrizioni a 500 brani per forzare l\'acquisto di un abbonamento, Spotify Migration Tool è completamente gratuito e senza tetti sul numero di brani o playlist.'
    },
    {
      question: 'È sicuro? Le mie credenziali Spotify o la password vengono salvate?',
      answer: 'Massima sicurezza: non inserisci mai la tua password nel nostro tool. L\'autenticazione avviene tramite il protocollo ufficiale Spotify OAuth 2.0 PKCE sui server di Spotify. Nessun token, password o informazione personale viene salvata o inviata a server esterni: tutto il processo avviene localmente nel tuo browser.'
    },
    {
      question: 'Posso trasferire sia playlist create da me sia playlist seguite?',
      answer: 'Sì! Puoi ricreare le playlist create da te sul nuovo profilo (mantenendo lo stesso nome e l\'ordine originale dei brani) e aggiungere nuovamente alla tua libreria le playlist create da altri o curate da Spotify.'
    },
    {
      question: 'Perché è richiesto un Client ID personale della dashboard Spotify Developers?',
      answer: 'Spotify impone quote di traffico orario rigide per le applicazioni pubbliche condivise. Usando il tuo Client ID personale (creabile gratuitamente in 1 minuto su developer.spotify.com), disponi di una quota dedicata e non sarai mai rallentato o bloccato dall\'attività di altri utenti.'
    }
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Hero Section */}
      <Box sx={{ textAlign: 'center', mb: 8 }}>
        <Box 
          sx={{ 
            background: 'linear-gradient(135deg, #1DB954 0%, #1ed760 50%, #1aa34a 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            mb: 2
          }}
        >
          <Typography 
            variant="h2" 
            component="h1" 
            fontWeight="800"
            sx={{ 
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              letterSpacing: '-0.02em'
            }}
          >
            Spotify Migration Tool
          </Typography>
        </Box>
        <Typography 
          variant="h5" 
          color="text.secondary" 
          paragraph
          sx={{ 
            maxWidth: '800px',
            mx: 'auto',
            fontWeight: 300,
            lineHeight: 1.4
          }}
        >
          Trasferisci facilmente playlist, brani salvati e artisti seguiti tra account Spotify diversi
        </Typography>
        
        {/* Progress Bar */}
        <Box sx={{ mt: 4, mb: 2 }}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Progresso configurazione: {Math.round(getProgressValue())}%
          </Typography>
          <LinearProgress 
            variant="determinate" 
            value={getProgressValue()} 
            sx={{ 
              height: 8, 
              borderRadius: 4,
              backgroundColor: 'rgba(255,255,255,0.1)',
              '& .MuiLinearProgress-bar': {
                background: 'linear-gradient(90deg, #1DB954 0%, #1ed760 100%)',
                borderRadius: 4
              }
            }} 
          />
        </Box>
      </Box>

      <Paper
        elevation={0}
        sx={{
          p: 4,
          borderRadius: 4,
          background: 'linear-gradient(135deg, rgba(29, 185, 84, 0.12) 0%, rgba(26, 163, 74, 0.06) 100%)',
          border: '1px solid rgba(29, 185, 84, 0.25)',
          mb: 6
        }}
      >
        <Typography variant="h5" fontWeight={700} sx={{ mb: 2 }}>
          Configura la tua app Spotify
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          Inserisci il tuo Client ID personale. Non usiamo un Client ID condiviso.
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Dashboard: <Link href="https://developer.spotify.com/dashboard" target="_blank" rel="noreferrer">https://developer.spotify.com/dashboard</Link>
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Passi rapidi: crea una app, copia il Client ID e aggiungi questi Redirect URI nella configurazione Spotify.
        </Typography>
        <Box sx={{ mb: 2, pl: 2 }}>
          <Typography variant="body2" sx={{ fontFamily: 'monospace', wordBreak: 'break-all' }}>
            SOURCE: {redirectUris.source}
          </Typography>
          <Typography variant="body2" sx={{ fontFamily: 'monospace', wordBreak: 'break-all' }}>
            DESTINATION: {redirectUris.destination}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
          <TextField
            label="Spotify Client ID"
            value={clientIdInput}
            onChange={(event) => setClientIdInput(event.target.value)}
            placeholder="Inserisci il Client ID della tua app"
            size="small"
            sx={{ minWidth: 320, flex: 1 }}
          />
          <Button variant="contained" color="primary" onClick={handleSaveClientId}>
            Salva Client ID
          </Button>
        </Box>
        {clientIdSaved ? (
          <Alert severity="success" sx={{ mt: 2 }}>
            Client ID configurato in locale nel browser.
          </Alert>
        ) : (
          <Alert severity="warning" sx={{ mt: 2 }}>
            Inserisci il Client ID prima di collegare gli account Spotify.
          </Alert>
        )}
      </Paper>

      {/* Steps Section */}
      <Grid container spacing={4} sx={{ mb: 8 }}>
        {steps.map((step, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Card 
              sx={{ 
                height: '100%',
                background: step.completed 
                  ? 'linear-gradient(135deg, #1DB954 0%, #1aa34a 100%)' 
                  : 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                borderRadius: 3,
                border: step.completed ? 'none' : '1px solid rgba(255,255,255,0.1)',
                transition: 'all 0.3s ease',
                transform: step.completed ? 'scale(1.02)' : 'scale(1)',
                '&:hover': {
                  transform: 'scale(1.05)',
                  boxShadow: '0 8px 25px rgba(29, 185, 84, 0.3)'
                }
              }}
            >
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <Box sx={{ mb: 2, position: 'relative' }}>
                  {step.icon}
                  {step.completed && (
                    <CheckCircleIcon 
                      sx={{ 
                        position: 'absolute', 
                        top: -5, 
                        right: -5, 
                        color: 'white', 
                        backgroundColor: '#1DB954', 
                        borderRadius: '50%',
                        fontSize: 20
                      }} 
                    />
                  )}
                </Box>
                <Typography variant="h6" gutterBottom fontWeight="600">
                  {step.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {step.description}
                </Typography>
              </CardContent>
              <CardActions sx={{ justifyContent: 'center', pb: 3 }}>
                {step.action ? (
                  <Button 
                    variant={step.completed ? "outlined" : "contained"}
                    onClick={step.action}
                    sx={{ 
                      borderRadius: 3,
                      px: 3,
                      color: step.completed ? 'white' : 'black',
                      backgroundColor: step.completed ? 'transparent' : '#1DB954',
                      borderColor: step.completed ? 'white' : 'transparent',
                      '&:hover': {
                        backgroundColor: step.completed ? 'rgba(255,255,255,0.1)' : '#1aa34a'
                      }
                    }}
                  >
                    {step.buttonText}
                  </Button>
                ) : (
                  <Chip 
                    icon={step.completed ? <CheckCircleIcon /> : <RadioButtonUncheckedIcon />}
                    label={step.completed ? "Completato" : "In attesa"}
                    color={step.completed ? "success" : "default"}
                    variant={step.completed ? "filled" : "outlined"}
                  />
                )}
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Features Section */}
      <Paper 
        elevation={0} 
        sx={{ 
          p: 6, 
          borderRadius: 4,
          background: 'linear-gradient(135deg, rgba(29, 185, 84, 0.1) 0%, rgba(26, 163, 74, 0.05) 100%)',
          border: '1px solid rgba(29, 185, 84, 0.2)',
          mb: 6
        }}
      >
        <Typography 
          variant="h4" 
          gutterBottom 
          textAlign="center" 
          fontWeight="700"
          sx={{ mb: 4 }}
        >
          Perché scegliere il nostro strumento?
        </Typography>
        
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Box sx={{ textAlign: 'center' }}>
                <Box sx={{ mb: 2 }}>
                  {feature.icon}
                </Box>
                <Typography variant="h6" gutterBottom fontWeight="600">
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Comparison Section */}
      <Paper 
        elevation={0}
        sx={{ 
          p: { xs: 3, md: 5 }, 
          borderRadius: 4,
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)',
          border: '1px solid rgba(255,255,255,0.08)',
          mb: 6
        }}
      >
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Chip 
            icon={<CompareArrowsIcon />} 
            label="Confronto Trasparente" 
            color="primary" 
            variant="outlined" 
            sx={{ mb: 1 }} 
          />
          <Typography variant="h4" fontWeight="700" gutterBottom>
            Spotify Migration Tool vs Altri Servizi Online
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 700, mx: 'auto' }}>
            Molti servizi terzi limitano i brani trasferibili o richiedono costosi abbonamenti mensili. Ecco perché la nostra soluzione è diversa.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {comparisons.map((comp, idx) => (
            <Grid item xs={12} sm={6} key={idx}>
              <Card sx={{ 
                height: '100%', 
                backgroundColor: 'rgba(24, 24, 24, 0.8)', 
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 3,
                p: 1
              }}>
                <CardContent sx={{ p: 2 }}>
                  <Typography variant="subtitle1" fontWeight="700" color="#1DB954" gutterBottom>
                    {comp.feature}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 1.5, gap: 1 }}>
                    <CheckCircleOutlineIcon sx={{ color: '#1DB954', fontSize: 22, mt: 0.3, flexShrink: 0 }} />
                    <Box>
                      <Typography variant="body2" fontWeight="600">
                        Spotify Migration Tool:
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {comp.ours}
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, opacity: 0.75 }}>
                    <BlockIcon sx={{ color: '#ff5252', fontSize: 20, mt: 0.3, flexShrink: 0 }} />
                    <Box>
                      <Typography variant="body2" fontWeight="600">
                        Servizi Commerciali (Soundiiz, TuneMyMusic):
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {comp.others}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Guida Passo-Passo Section */}
      <Paper 
        elevation={0}
        sx={{ 
          p: { xs: 3, md: 5 }, 
          borderRadius: 4,
          background: 'linear-gradient(135deg, rgba(29, 185, 84, 0.08) 0%, rgba(26, 163, 74, 0.02) 100%)',
          border: '1px solid rgba(29, 185, 84, 0.2)',
          mb: 6
        }}
      >
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Chip 
            icon={<MenuBookIcon />} 
            label="Guida Rapida" 
            color="primary" 
            variant="outlined" 
            sx={{ mb: 1 }} 
          />
          <Typography variant="h4" fontWeight="700" gutterBottom>
            Come Trasferire Playlist tra Due Account Spotify
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 750, mx: 'auto' }}>
            Segui questi 3 passaggi guidati per spostare l'intera tua libreria musicale da un vecchio profilo Spotify a uno nuovo in pochi minuti.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Box sx={{ p: 2.5, backgroundColor: 'rgba(24, 24, 24, 0.6)', borderRadius: 3, height: '100%', border: '1px solid rgba(255,255,255,0.05)' }}>
              <Typography variant="h6" fontWeight="700" color="#1DB954" gutterBottom>
                Passo 1: Imposta il Client ID
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Crea una semplice app gratuita nella <strong>Spotify Developer Dashboard</strong> per ottenere una quota API dedicata, veloce e senza rate-limit di gruppo.
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                Richiede meno di 60 secondi e assicura privacy assoluta.
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ p: 2.5, backgroundColor: 'rgba(24, 24, 24, 0.6)', borderRadius: 3, height: '100%', border: '1px solid rgba(255,255,255,0.05)' }}>
              <Typography variant="h6" fontWeight="700" color="#1DB954" gutterBottom>
                Passo 2: Collega gli Account
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Autorizza prima l'account <strong>sorgente</strong> (da cui leggere i dati) e successivamente l'account di <strong>destinazione</strong> con login ufficiale Spotify.
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                Nessuna password viene condivisa; tutto avviene tramite token sicuro PKCE.
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ p: 2.5, backgroundColor: 'rgba(24, 24, 24, 0.6)', borderRadius: 3, height: '100%', border: '1px solid rgba(255,255,255,0.05)' }}>
              <Typography variant="h6" fontWeight="700" color="#1DB954" gutterBottom>
                Passo 3: Seleziona e Migra
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Visualizza l'anteprima, seleziona quali playlist, brani preferiti e artisti copiare e premi <strong>Inizia Migrazione</strong> per avviare il duplicatore.
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                L'account di origine non viene toccato: i tuoi dati restano intatti.
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* FAQ Section */}
      <Box sx={{ mb: 8 }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Chip 
            icon={<HelpOutlineIcon />} 
            label="FAQ" 
            color="primary" 
            variant="outlined" 
            sx={{ mb: 1 }} 
          />
          <Typography variant="h4" fontWeight="700" gutterBottom>
            Domande Frequenti sulla Migrazione Spotify
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 700, mx: 'auto' }}>
            Tutto quello che devi sapere su sicurezza, privacy, limiti e funzionamento del trasferimento.
          </Typography>
        </Box>

        <Box sx={{ maxWidth: 900, mx: 'auto' }}>
          {faqs.map((faq, index) => (
            <Accordion 
              key={index} 
              sx={{ 
                backgroundColor: 'rgba(24, 24, 24, 0.85)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '12px !important',
                mb: 2,
                '&:before': { display: 'none' },
                '&.Mui-expanded': {
                  borderColor: 'rgba(29, 185, 84, 0.4)'
                }
              }}
            >
              <AccordionSummary 
                expandIcon={<ExpandMoreIcon sx={{ color: '#1DB954' }} />}
                sx={{ px: 3, py: 1 }}
              >
                <Typography variant="subtitle1" fontWeight="600">
                  {faq.question}
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ px: 3, pb: 3, pt: 0 }}>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  {faq.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Box>

      {/* CTA Section */}
      <Box sx={{ textAlign: 'center' }}>
        {!sourceAuthenticated && !destAuthenticated ? (
          <Button 
            variant="contained" 
            size="large" 
            onClick={() => navigate('/auth/source')}
            sx={{ 
              px: 6, 
              py: 2,
              fontSize: '1.1rem',
              fontWeight: 600,
              borderRadius: 4,
              background: 'linear-gradient(90deg, #1DB954 0%, #1ed760 100%)',
              color: 'black',
              '&:hover': {
                background: 'linear-gradient(90deg, #1aa34a 0%, #1DB954 100%)',
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 25px rgba(29, 185, 84, 0.4)'
              },
              transition: 'all 0.3s ease'
            }}
          >
            🚀 Inizia Ora
          </Button>
        ) : sourceAuthenticated && !destAuthenticated ? (
          <Button 
            variant="contained" 
            size="large" 
            onClick={() => navigate('/auth/destination')}
            sx={{ 
              px: 6, 
              py: 2,
              fontSize: '1.1rem',
              fontWeight: 600,
              borderRadius: 4,
              background: 'linear-gradient(90deg, #1DB954 0%, #1ed760 100%)',
              color: 'black'
            }}
          >
            Connetti Account Destinazione
          </Button>
        ) : sourceAuthenticated && destAuthenticated ? (
          <Button 
            variant="contained" 
            size="large" 
            onClick={() => navigate('/preview')}
            sx={{ 
              px: 6, 
              py: 2,
              fontSize: '1.1rem',
              fontWeight: 600,
              borderRadius: 4,
              background: 'linear-gradient(90deg, #1DB954 0%, #1ed760 100%)',
              color: 'black'
            }}
          >
            ✨ Continua alla Migrazione
          </Button>
        ) : null}
      </Box>
      
      <Box sx={{ mt: 6, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary" sx={{ opacity: 0.7 }}>
          🔒 Questo strumento utilizza l'API ufficiale di Spotify e trasferisce i tuoi dati in modo sicuro.<br/>
          Non memorizziamo alcuna informazione personale o dati Spotify.
        </Typography>
      </Box>
    </Container>
  );
};

export default Home;