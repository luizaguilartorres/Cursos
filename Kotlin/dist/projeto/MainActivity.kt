package com.example.sessoesdeestudo

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalSoftwareKeyboardController
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp

private data class Sessao(val id: Int, val materia: String, val minutos: Int)

internal fun minutosValidos(texto: String): Int? {
    val numero = texto.trim()
    if (numero.isEmpty() || numero.any { it !in '0'..'9' }) return null
    return numero.toIntOrNull()?.takeIf { it in 1..600 }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                var materia by remember { mutableStateOf("") }
                var duracao by remember { mutableStateOf("") }
                var erro by remember { mutableStateOf("") }
                val sessoes = remember { mutableStateListOf<Sessao>() }
                val teclado = LocalSoftwareKeyboardController.current

                LazyColumn(
                    modifier = Modifier.fillMaxSize().safeDrawingPadding().imePadding(),
                    contentPadding = androidx.compose.foundation.layout.PaddingValues(24.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    item {
                        Text("Sessões de estudo", style = MaterialTheme.typography.headlineMedium)
                        Text("Total: ${sessoes.sumOf { it.minutos.toLong() }} min")
                    }
                    item {
                        OutlinedTextField(
                            value = materia,
                            onValueChange = { materia = it },
                            label = { Text("Matéria") },
                            singleLine = true,
                            modifier = Modifier.fillMaxWidth()
                        )
                    }
                    item {
                        OutlinedTextField(
                            value = duracao,
                            onValueChange = { duracao = it },
                            label = { Text("Minutos") },
                            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                            singleLine = true,
                            modifier = Modifier.fillMaxWidth()
                        )
                    }
                    item {
                        Button(onClick = {
                            val minutos = minutosValidos(duracao)
                            val nome = materia.trim()
                            if (nome.isEmpty() || nome.length > 80 || minutos == null) {
                                erro = "Informe uma matéria de até 80 caracteres e de 1 a 600 minutos."
                            } else {
                                sessoes.add(Sessao(sessoes.size + 1, nome, minutos))
                                materia = ""
                                duracao = ""
                                erro = ""
                                teclado?.hide()
                            }
                        }) { Text("Adicionar sessão") }
                        if (erro.isNotEmpty()) Text(erro, color = MaterialTheme.colorScheme.error)
                    }
                    items(sessoes, key = { it.id }) { sessao ->
                        Text("${sessao.materia} · ${sessao.minutos} min")
                    }
                }
            }
        }
    }
}
