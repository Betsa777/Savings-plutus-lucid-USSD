-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : localhost
-- Généré le : lun. 15 déc. 2025 à 02:10
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `wallet`
--

-- --------------------------------------------------------

--
-- Structure de la table `conversion`
--

CREATE TABLE `conversion` (
  `id_conv` varchar(200) NOT NULL,
  `montant` int(11) NOT NULL,
  `tStamp` timestamp NOT NULL DEFAULT current_timestamp(),
  `id_user` varchar(200) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `transaction`
--

CREATE TABLE `transaction` (
  `id_trans` varchar(200) NOT NULL,
  `addr_env` varchar(200) NOT NULL,
  `addr_rec` varchar(200) NOT NULL,
  `id_user` varchar(200) NOT NULL,
  `montant` double NOT NULL,
  `tStamp` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `user`
--

CREATE TABLE `user` (
  `id_user` varchar(200) NOT NULL,
  `addr` varchar(200) NOT NULL,
  `seed` text NOT NULL,
  `nom` varchar(40) NOT NULL,
  `prenom` varchar(40) NOT NULL,
  `code` text NOT NULL,
  `solde` double NOT NULL DEFAULT 0,
  `numero` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `user`
--

INSERT INTO `user` (`id_user`, `addr`, `seed`, `nom`, `prenom`, `code`, `solde`, `numero`) VALUES
('a9f13698-f8f6-4919-ab57-be063f17f75d', 'addr_test1qq0gl3d97yjuwzyrurtuvvkz34dpyxn2xjlwxqsdakz87npkvspdph089kqww08sctlcny2ezrc8nhgvmaddjsv67ckqmmqnk2', 'differ electric general apology hidden cool okay faint mail adapt bundle alter raw visa depth artist rather custom merry loop renew enemy easy ramp', 'Dakd', 'Dakp', '$2b$10$MejzQts..gmrRx6lnBhXG.EsTkzXrZLwm.YzE1HDiQ721mp/JNSbC', 0, '+22672893626'),
('ce75cda5-fcc8-4048-8048-01dd83ce60ae', 'addr_test1qzj8vs38k0j7d4llt3ewc2c5t6fm2wp5ev3cjd8d6zyaf9pgxu5ezrqpyyn4rzhc5jrjm7599mdshehy723ucxr6w66s5fmx4a', 'emotion plug sign twist music clip heavy reduce flight roof differ right galaxy van fabric gift pattern peace betray expect cart educate average leg', 'Dakuyo', 'Betsaleel', '$2b$10$NCi94kEbw2YH8DbxZlC/0OLJVHYfXiX4b13VPbzfBlRInAWI5ut66', 0, '+22669696968'),
('dc63efe8-f379-4aef-ad1f-be0f308d26cd', 'addr_test1qpagfd58x5tvws5p6ayr4ryg9tl4e8j0e3p3e2yljhl8u5khp5mr04s6qwq6m7dm8m67vykhsgusfn0fzjy8pzud8nesy94z8u', 'push evolve seven cart six cancel penalty vessel depth empty flag month sketch sudden swing neglect say smart amazing above filter banana alter lounge', 'Dakuyo', 'Betsaleel', '$2b$10$pxXQ/EJOo03OuJ16xenzNeOuruGsgwRNqryRYSlXI0bs5dbmshXC2', 6712.084296419998, '+22607467573');

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `conversion`
--
ALTER TABLE `conversion`
  ADD UNIQUE KEY `uniq_id_conv` (`id_conv`),
  ADD KEY `fk_conversion_user` (`id_user`);

--
-- Index pour la table `transaction`
--
ALTER TABLE `transaction`
  ADD UNIQUE KEY `uniq_id_trans` (`id_trans`),
  ADD KEY `fk_transaction_user` (`id_user`);

--
-- Index pour la table `user`
--
ALTER TABLE `user`
  ADD UNIQUE KEY `id_user` (`id_user`);

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `conversion`
--
ALTER TABLE `conversion`
  ADD CONSTRAINT `fk_conversion_user` FOREIGN KEY (`id_user`) REFERENCES `user` (`id_user`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `transaction`
--
ALTER TABLE `transaction`
  ADD CONSTRAINT `fk_transaction_user` FOREIGN KEY (`id_user`) REFERENCES `user` (`id_user`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
