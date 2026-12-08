import 'package:flutter/material.dart';

void main() => runApp(const App());

int? minutosValidos(String texto) {
  final numero = texto.trim();
  if (!RegExp(r'^[0-9]+$').hasMatch(numero)) return null;
  final minutos = int.tryParse(numero);
  return minutos != null && minutos >= 1 && minutos <= 600 ? minutos : null;
}

class App extends StatelessWidget {
  const App({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Sessões de estudo',
      theme: ThemeData(colorSchemeSeed: Colors.teal),
      home: const Tela(),
    );
  }
}

class Tela extends StatefulWidget {
  const Tela({super.key});

  @override
  State<Tela> createState() => _TelaState();
}

class _TelaState extends State<Tela> {
  final materia = TextEditingController();
  final duracao = TextEditingController();
  final sessoes = <({String materia, int minutos})>[];
  String? erro;

  @override
  void dispose() {
    materia.dispose();
    duracao.dispose();
    super.dispose();
  }

  void adicionar() {
    final nome = materia.text.trim();
    final minutos = minutosValidos(duracao.text);
    if (nome.isEmpty || nome.length > 80 || minutos == null) {
      setState(() {
        erro = 'Informe uma matéria de até 80 caracteres e de 1 a 600 minutos.';
      });
      return;
    }
    setState(() {
      sessoes.add((materia: nome, minutos: minutos));
      erro = null;
      materia.clear();
      duracao.clear();
    });
    FocusScope.of(context).unfocus();
  }

  @override
  Widget build(BuildContext context) {
    final total = sessoes.fold(0, (soma, sessao) => soma + sessao.minutos);
    return Scaffold(
      appBar: AppBar(title: const Text('Sessões de estudo')),
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.all(20),
          children: [
            Text('Total: $total min', style: Theme.of(context).textTheme.headlineSmall),
            TextField(
              controller: materia,
              decoration: const InputDecoration(labelText: 'Matéria'),
            ),
            TextField(
              controller: duracao,
              decoration: const InputDecoration(labelText: 'Minutos'),
              keyboardType: TextInputType.number,
            ),
            const SizedBox(height: 12),
            FilledButton(onPressed: adicionar, child: const Text('Adicionar sessão')),
            if (erro != null)
              Semantics(liveRegion: true, child: Text(erro!)),
            for (final sessao in sessoes)
              ListTile(title: Text(sessao.materia), trailing: Text('${sessao.minutos} min')),
          ],
        ),
      ),
    );
  }
}
